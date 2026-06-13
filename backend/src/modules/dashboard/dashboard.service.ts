import {ForbiddenException, Injectable} from '@nestjs/common';
import {Role} from '@prisma/client';
import {AuthenticatedUser} from '../../common/types/authenticated-user.type';
import {PrismaService} from '../../prisma/prisma.service';
import {CaregiversService} from '../caregivers/caregivers.service';

@Injectable()
export class DashboardService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly caregiversService: CaregiversService,
  ) {}

  async getDashboard(userId: string, requester: AuthenticatedUser) {
    await this.assertCanViewElder(userId, requester);

    const [latestHealth, latestVoiceInteraction, latestVoiceSession, latestWellnessInsight, recentAlerts, healthRecords, notifications] = await Promise.all([
      this.prisma.healthRecord.findFirst({where: {userId}, orderBy: {timestamp: 'desc'}}),
      this.prisma.voiceConversation.findFirst({where: {userId}, orderBy: {timestamp: 'desc'}}),
      this.prisma.voiceSession.findFirst({where: {userId}, orderBy: {createdAt: 'desc'}}),
      this.prisma.wellnessInsight.findFirst({where: {userId}, orderBy: {createdAt: 'desc'}}),
      this.prisma.sOSEvent.findMany({where: {userId}, orderBy: {timestamp: 'desc'}, take: 5}),
      this.prisma.healthRecord.findMany({where: {userId}, orderBy: {timestamp: 'desc'}, take: 7}),
      requester.role === Role.caregiver
        ? this.prisma.caregiverNotification.findMany({where: {caregiverId: requester.id, elderId: userId}, orderBy: {createdAt: 'desc'}, take: 5})
        : Promise.resolve([]),
    ]);

    return {
      latestHealth,
      latestVoiceInteraction,
      latestVoiceSession,
      latestWellnessInsight,
      recentAlerts,
      notifications,
      wellnessSummary: this.buildWellnessSummary(healthRecords),
    };
  }

  private async assertCanViewElder(elderId: string, requester: AuthenticatedUser) {
    if (requester.role === Role.elder && requester.id !== elderId) {
      throw new ForbiddenException('Elder accounts can only view their own dashboard.');
    }

    if (requester.role === Role.caregiver) {
      const linked = await this.caregiversService.isLinkedToElder(requester.id, elderId);
      if (!linked) {
        throw new ForbiddenException('This elder is not linked to the caregiver account.');
      }
    }
  }

  private buildWellnessSummary(
    records: Array<{heartRate: number; steps: number; sleepHours: number}>,
  ) {
    if (records.length === 0) {
      return {
        score: null,
        status: 'No data',
        insights: ['No recent health records available.'],
      };
    }

    const latest = records[0];
    const sleepScore = Math.min(latest.sleepHours / 8, 1) * 3;
    const activityScore = Math.min(latest.steps / 6000, 1) * 3;
    const heartScore = latest.heartRate >= 55 && latest.heartRate <= 100 ? 4 : 2;
    const score = Number((sleepScore + activityScore + heartScore).toFixed(1));

    return {
      score,
      status: score >= 7 ? 'Good' : score >= 5 ? 'Watch' : 'Needs attention',
      insights: [
        `Average of ${records.length} recent health record(s).`,
        latest.steps >= 5000 ? 'Activity is within the normal range.' : 'Activity is slightly below target.',
        latest.sleepHours >= 7 ? 'Sleep looks stable.' : 'Sleep was below the usual goal.',
      ],
    };
  }
}

"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../../prisma/prisma.service");
const caregivers_service_1 = require("../caregivers/caregivers.service");
let DashboardService = class DashboardService {
    constructor(prisma, caregiversService) {
        this.prisma = prisma;
        this.caregiversService = caregiversService;
    }
    async getDashboard(userId, requester) {
        await this.assertCanViewElder(userId, requester);
        const [latestHealth, latestVoiceInteraction, latestVoiceSession, latestWellnessInsight, recentAlerts, healthRecords, notifications] = await Promise.all([
            this.prisma.healthRecord.findFirst({ where: { userId }, orderBy: { timestamp: 'desc' } }),
            this.prisma.voiceConversation.findFirst({ where: { userId }, orderBy: { timestamp: 'desc' } }),
            this.prisma.voiceSession.findFirst({ where: { userId }, orderBy: { createdAt: 'desc' } }),
            this.prisma.wellnessInsight.findFirst({ where: { userId }, orderBy: { createdAt: 'desc' } }),
            this.prisma.sOSEvent.findMany({ where: { userId }, orderBy: { timestamp: 'desc' }, take: 5 }),
            this.prisma.healthRecord.findMany({ where: { userId }, orderBy: { timestamp: 'desc' }, take: 7 }),
            requester.role === client_1.Role.caregiver
                ? this.prisma.caregiverNotification.findMany({ where: { caregiverId: requester.id, elderId: userId }, orderBy: { createdAt: 'desc' }, take: 5 })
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
    async assertCanViewElder(elderId, requester) {
        if (requester.role === client_1.Role.elder && requester.id !== elderId) {
            throw new common_1.ForbiddenException('Elder accounts can only view their own dashboard.');
        }
        if (requester.role === client_1.Role.caregiver) {
            const linked = await this.caregiversService.isLinkedToElder(requester.id, elderId);
            if (!linked) {
                throw new common_1.ForbiddenException('This elder is not linked to the caregiver account.');
            }
        }
    }
    buildWellnessSummary(records) {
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
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        caregivers_service_1.CaregiversService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map
import { AuthenticatedUser } from '../../common/types/authenticated-user.type';
import { PrismaService } from '../../prisma/prisma.service';
import { CaregiversService } from '../caregivers/caregivers.service';
export declare class DashboardService {
    private readonly prisma;
    private readonly caregiversService;
    constructor(prisma: PrismaService, caregiversService: CaregiversService);
    getDashboard(userId: string, requester: AuthenticatedUser): Promise<{
        latestHealth: {
            id: string;
            userId: string;
            heartRate: number;
            steps: number;
            sleepHours: number;
            batteryLevel: number;
            timestamp: Date;
        } | null;
        latestVoiceInteraction: {
            id: string;
            userId: string;
            timestamp: Date;
            transcript: string;
            aiResponse: string;
        } | null;
        latestVoiceSession: {
            id: string;
            createdAt: Date;
            userId: string;
            conversationId: string;
            audioUrl: string | null;
            transcript: string;
            aiResponse: string;
        } | null;
        latestWellnessInsight: {
            id: string;
            mood: string;
            energy: string;
            activityConcern: boolean;
            summary: string;
            createdAt: Date;
            userId: string;
            voiceSessionId: string;
        } | null;
        recentAlerts: {
            message: string;
            id: string;
            userId: string;
            timestamp: Date;
        }[];
        notifications: never[] | {
            message: string;
            id: string;
            createdAt: Date;
            caregiverId: string;
            elderId: string;
            title: string;
            read: boolean;
        }[];
        wellnessSummary: {
            score: null;
            status: string;
            insights: string[];
        } | {
            score: number;
            status: string;
            insights: string[];
        };
    }>;
    private assertCanViewElder;
    private buildWellnessSummary;
}

import { AuthenticatedUser } from '../../common/types/authenticated-user.type';
import { PrismaService } from '../../prisma/prisma.service';
import { AIService } from '../ai/ai.service';
import { ConversationsService } from '../conversations/conversations.service';
import { CoquiService } from '../coqui/coqui.service';
import { RealtimeGateway } from '../realtime/realtime.gateway';
import { CreateVoiceConversationDto } from './dto/create-voice-conversation.dto';
import { VoiceChatDto } from './dto/voice-chat.dto';
export declare class VoiceService {
    private readonly prisma;
    private readonly aiService;
    private readonly conversationsService;
    private readonly coquiService;
    private readonly realtimeGateway;
    private readonly logger;
    constructor(prisma: PrismaService, aiService: AIService, conversationsService: ConversationsService, coquiService: CoquiService, realtimeGateway: RealtimeGateway);
    create(dto: CreateVoiceConversationDto, audioFile?: Express.Multer.File): Promise<{
        id: string;
        userId: string;
        timestamp: Date;
        transcript: string;
        aiResponse: string;
    }>;
    history(userId: string): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        userId: string;
        timestamp: Date;
        transcript: string;
        aiResponse: string;
    }[]>;
    latest(userId: string): import(".prisma/client").Prisma.Prisma__VoiceConversationClient<{
        id: string;
        userId: string;
        timestamp: Date;
        transcript: string;
        aiResponse: string;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    chat(user: AuthenticatedUser, dto: VoiceChatDto, audioFile: Express.Multer.File): Promise<{
        conversationId: string;
        transcript: string;
        response: string;
        aiResponse: string;
        audioUrl: string | null;
        wellnessSummary: import("../ai/ai.service").WellnessInsightResult;
        mode: string;
        voiceEngine: string;
        messages: {
            id: string;
            role: import(".prisma/client").$Enums.MessageRole;
            createdAt: Date;
            userId: string;
            conversationId: string;
            content: string;
            audioUrl: string | null;
        }[];
    }>;
    private generateSpeechIfAvailable;
    private createCaregiverNotifications;
}

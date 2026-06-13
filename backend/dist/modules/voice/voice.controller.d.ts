import { AuthenticatedUser } from '../../common/types/authenticated-user.type';
import { CreateVoiceConversationDto } from './dto/create-voice-conversation.dto';
import { VoiceChatDto } from './dto/voice-chat.dto';
import { VoiceService } from './voice.service';
export declare class VoiceController {
    private readonly voiceService;
    constructor(voiceService: VoiceService);
    chat(user: AuthenticatedUser, dto: VoiceChatDto, audioFile?: Express.Multer.File): Promise<{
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
}

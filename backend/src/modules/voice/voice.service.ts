import {Injectable, Logger} from '@nestjs/common';
import {AuthenticatedUser} from '../../common/types/authenticated-user.type';
import {PrismaService} from '../../prisma/prisma.service';
import {AIService} from '../ai/ai.service';
import {ConversationsService} from '../conversations/conversations.service';
import {CoquiService} from '../coqui/coqui.service';
import {RealtimeGateway} from '../realtime/realtime.gateway';
import {CreateVoiceConversationDto} from './dto/create-voice-conversation.dto';
import {VoiceChatDto} from './dto/voice-chat.dto';

@Injectable()
export class VoiceService {
  private readonly logger = new Logger(VoiceService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly aiService: AIService,
    private readonly conversationsService: ConversationsService,
    private readonly coquiService: CoquiService,
    private readonly realtimeGateway: RealtimeGateway,
  ) {}

  async create(dto: CreateVoiceConversationDto, audioFile?: Express.Multer.File) {
    void audioFile;
    const aiResponse = await this.aiService.generateCompanionResponse(dto.transcript);

    return this.prisma.voiceConversation.create({
      data: {
        userId: dto.userId,
        transcript: dto.transcript,
        aiResponse,
        timestamp: dto.timestamp ? new Date(dto.timestamp) : new Date(),
      },
    });
  }

  history(userId: string) {
    return this.prisma.voiceConversation.findMany({
      where: {userId},
      orderBy: {timestamp: 'desc'},
    });
  }

  latest(userId: string) {
    return this.prisma.voiceConversation.findFirst({
      where: {userId},
      orderBy: {timestamp: 'desc'},
    });
  }

  async chat(user: AuthenticatedUser, dto: VoiceChatDto, audioFile: Express.Multer.File) {
    this.logger.log(
      `Voice chat upload received: ${audioFile.originalname || 'audio'} ${audioFile.mimetype} ${audioFile.size} bytes`,
    );

    const conversation = await this.conversationsService.getOrCreate(user.id, dto.conversationId);
    const priorMessages = await this.conversationsService.getRecentMessages(conversation.id);
    const history = priorMessages
      .reverse()
      .map((message) => ({role: message.role, content: message.content}));

    const transcript = await this.aiService.transcribeAudio(audioFile);
    const response = await this.aiService.generateCompanionResponseWithHistory(transcript, history);
    const audioUrl = await this.generateSpeechIfAvailable(response);
    const wellnessSummary = await this.aiService.generateWellnessInsight(transcript, response);

    const [userMessage, assistantMessage] = await Promise.all([
      this.conversationsService.addMessage(user.id, conversation.id, 'user', transcript),
      this.conversationsService.addMessage(user.id, conversation.id, 'assistant', response, audioUrl),
    ]);

    const voiceSession = await this.prisma.voiceSession.create({
      data: {
        userId: user.id,
        conversationId: conversation.id,
        transcript,
        aiResponse: response,
        audioUrl,
      },
    });

    await Promise.all([
      this.prisma.wellnessInsight.create({
        data: {
          userId: user.id,
          voiceSessionId: voiceSession.id,
          mood: wellnessSummary.mood,
          energy: wellnessSummary.energy,
          activityConcern: wellnessSummary.activityConcern,
          summary: wellnessSummary.summary,
        },
      }),
      this.prisma.voiceConversation.create({
        data: {
          userId: user.id,
          transcript,
          aiResponse: response,
        },
      }),
      this.createCaregiverNotifications(user.id, transcript, wellnessSummary),
    ]);

    this.realtimeGateway.emitVoiceInteraction({
      elderId: user.id,
      transcript,
      response,
      audioUrl,
      timestamp: voiceSession.createdAt.toISOString(),
      wellnessSummary,
    });

    return {
      conversationId: conversation.id,
      transcript,
      response,
      aiResponse: response,
      audioUrl,
      wellnessSummary,
      mode: this.aiService.isConfigured() ? 'live' : 'demo',
      voiceEngine: audioUrl ? 'coqui-xtts' : 'text-only',
      messages: [userMessage, assistantMessage],
    };
  }

  private async generateSpeechIfAvailable(response: string): Promise<string | null> {
    try {
      return await this.coquiService.generateSpeech(response);
    } catch (error) {
      this.logger.warn(
        `Coqui XTTS unavailable; returning transcript and text response only. ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      return null;
    }
  }

  private async createCaregiverNotifications(
    elderId: string,
    transcript: string,
    wellnessSummary: {mood: string; energy: string; summary: string},
  ) {
    if (wellnessSummary.energy !== 'low' && wellnessSummary.mood !== 'negative') {
      return;
    }

    const [elder, links] = await Promise.all([
      this.prisma.user.findUnique({where: {id: elderId}}),
      this.prisma.caregiverElderLink.findMany({where: {elderId}}),
    ]);

    const elderName = elder?.name ?? 'The elder';
    await Promise.all(
      links.map((link) =>
        this.prisma.caregiverNotification.create({
          data: {
            caregiverId: link.caregiverId,
            elderId,
            title: 'Voice check-in update',
            message: `${elderName} reported feeling tired during today's check-in.`,
          },
        }),
      ),
    );
  }
}

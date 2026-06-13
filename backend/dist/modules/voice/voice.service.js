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
var VoiceService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.VoiceService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const ai_service_1 = require("../ai/ai.service");
const conversations_service_1 = require("../conversations/conversations.service");
const coqui_service_1 = require("../coqui/coqui.service");
const realtime_gateway_1 = require("../realtime/realtime.gateway");
let VoiceService = VoiceService_1 = class VoiceService {
    constructor(prisma, aiService, conversationsService, coquiService, realtimeGateway) {
        this.prisma = prisma;
        this.aiService = aiService;
        this.conversationsService = conversationsService;
        this.coquiService = coquiService;
        this.realtimeGateway = realtimeGateway;
        this.logger = new common_1.Logger(VoiceService_1.name);
    }
    async create(dto, audioFile) {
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
    history(userId) {
        return this.prisma.voiceConversation.findMany({
            where: { userId },
            orderBy: { timestamp: 'desc' },
        });
    }
    latest(userId) {
        return this.prisma.voiceConversation.findFirst({
            where: { userId },
            orderBy: { timestamp: 'desc' },
        });
    }
    async chat(user, dto, audioFile) {
        this.logger.log(`Voice chat upload received: ${audioFile.originalname || 'audio'} ${audioFile.mimetype} ${audioFile.size} bytes`);
        const conversation = await this.conversationsService.getOrCreate(user.id, dto.conversationId);
        const priorMessages = await this.conversationsService.getRecentMessages(conversation.id);
        const history = priorMessages
            .reverse()
            .map((message) => ({ role: message.role, content: message.content }));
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
    async generateSpeechIfAvailable(response) {
        try {
            return await this.coquiService.generateSpeech(response);
        }
        catch (error) {
            this.logger.warn(`Coqui XTTS unavailable; returning transcript and text response only. ${error instanceof Error ? error.message : String(error)}`);
            return null;
        }
    }
    async createCaregiverNotifications(elderId, transcript, wellnessSummary) {
        if (wellnessSummary.energy !== 'low' && wellnessSummary.mood !== 'negative') {
            return;
        }
        const [elder, links] = await Promise.all([
            this.prisma.user.findUnique({ where: { id: elderId } }),
            this.prisma.caregiverElderLink.findMany({ where: { elderId } }),
        ]);
        const elderName = elder?.name ?? 'The elder';
        await Promise.all(links.map((link) => this.prisma.caregiverNotification.create({
            data: {
                caregiverId: link.caregiverId,
                elderId,
                title: 'Voice check-in update',
                message: `${elderName} reported feeling tired during today's check-in.`,
            },
        })));
    }
};
exports.VoiceService = VoiceService;
exports.VoiceService = VoiceService = VoiceService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        ai_service_1.AIService,
        conversations_service_1.ConversationsService,
        coqui_service_1.CoquiService,
        realtime_gateway_1.RealtimeGateway])
], VoiceService);
//# sourceMappingURL=voice.service.js.map
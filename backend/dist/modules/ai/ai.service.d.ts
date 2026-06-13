import { ConfigService } from '@nestjs/config';
export type CompanionHistoryMessage = {
    role: 'user' | 'assistant';
    content: string;
};
export type WellnessInsightResult = {
    mood: 'positive' | 'neutral' | 'negative';
    energy: 'low' | 'normal' | 'high';
    activityConcern: boolean;
    summary: string;
};
export declare class AIService {
    private readonly configService;
    private readonly logger;
    private readonly client?;
    private readonly model;
    constructor(configService: ConfigService);
    isConfigured(): boolean;
    generateCompanionResponse(transcript: string): Promise<string>;
    transcribeAudio(audioFile: Express.Multer.File): Promise<string>;
    generateCompanionResponseWithHistory(transcript: string, history: CompanionHistoryMessage[]): Promise<string>;
    synthesizeSpeech(text: string): Promise<Buffer | null>;
    generateWellnessInsight(transcript: string, response: string): Promise<WellnessInsightResult>;
    private fallbackWellnessInsight;
    private normalizeMood;
    private normalizeEnergy;
}

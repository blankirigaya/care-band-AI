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
var AIService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const openai_1 = require("openai");
const uploads_1 = require("openai/uploads");
const SYSTEM_PROMPT = `You are Asha, a warm and supportive AI-powered elder-care wellness companion.

Rules:
- Be calm, caring, respectful, and human.
- Keep responses under 3 sentences.
- Ask at most one follow-up question.
- Encourage walking, hydration, social connection, rest, and healthy routines when relevant.
- Remember prior conversation details and refer to them naturally.
- Never diagnose diseases.
- Never claim the user has depression or any medical condition.
- Never replace healthcare professionals.
- Never provide emergency medical advice. If the user may be unsafe, encourage contacting a caregiver or local emergency services.
- Avoid repetitive phrasing.

Return conversational responses.`;
let AIService = AIService_1 = class AIService {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(AIService_1.name);
        const apiKey = this.configService.get('OPENAI_API_KEY');
        this.model = this.configService.get('OPENAI_MODEL', 'gpt-4o');
        this.client = apiKey ? new openai_1.default({ apiKey }) : undefined;
    }
    isConfigured() {
        return Boolean(this.client);
    }
    async generateCompanionResponse(transcript) {
        return this.generateCompanionResponseWithHistory(transcript, []);
    }
    async transcribeAudio(audioFile) {
        if (!this.client) {
            this.logger.warn('OPENAI_API_KEY is not set. Cannot transcribe audio.');
            throw new common_1.ServiceUnavailableException('Real voice transcription is unavailable because OPENAI_API_KEY is not configured.');
        }
        const file = await (0, uploads_1.toFile)(audioFile.buffer, audioFile.originalname || 'voice.m4a', {
            type: audioFile.mimetype,
        });
        const transcription = await this.client.audio.transcriptions.create({
            file,
            model: 'whisper-1',
        });
        const transcript = transcription.text.trim();
        if (!transcript) {
            throw new common_1.ServiceUnavailableException('Whisper returned an empty transcript. Please try speaking again.');
        }
        return transcript;
    }
    async generateCompanionResponseWithHistory(transcript, history) {
        if (!this.client) {
            this.logger.warn('OPENAI_API_KEY is not set. Returning safe fallback response.');
            return 'I hear you. Please take it slowly, drink some water, and let your caregiver know if you feel unwell.';
        }
        const completion = await this.client.chat.completions.create({
            model: this.model,
            messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                ...history.slice(-12),
                { role: 'user', content: transcript },
            ],
            temperature: 0.65,
            max_tokens: 140,
        });
        return (completion.choices[0]?.message?.content?.trim() ??
            'I am here with you. Please take it slowly and keep following your routine.');
    }
    async synthesizeSpeech(text) {
        if (!this.client) {
            this.logger.warn('OPENAI_API_KEY is not set. Skipping speech synthesis.');
            return null;
        }
        const speech = await this.client.audio.speech.create({
            model: 'gpt-4o-mini-tts',
            voice: 'shimmer',
            response_format: 'mp3',
            input: text,
            instructions: 'Speak warmly and calmly like Asha, a caring elder-care companion.',
        });
        return Buffer.from(await speech.arrayBuffer());
    }
    async generateWellnessInsight(transcript, response) {
        if (!this.client) {
            return this.fallbackWellnessInsight(transcript);
        }
        try {
            const completion = await this.client.chat.completions.create({
                model: this.model,
                messages: [
                    {
                        role: 'system',
                        content: 'Return only JSON with keys mood, energy, activityConcern, summary. ' +
                            'mood must be positive, neutral, or negative. energy must be low, normal, or high. ' +
                            'Do not diagnose. Do not mention depression. Keep summary concise and observational.',
                    },
                    {
                        role: 'user',
                        content: `User transcript: ${transcript}\nAsha response: ${response}`,
                    },
                ],
                response_format: { type: 'json_object' },
                temperature: 0.2,
                max_tokens: 120,
            });
            const raw = completion.choices[0]?.message?.content ?? '{}';
            const parsed = JSON.parse(raw);
            return {
                mood: this.normalizeMood(parsed.mood),
                energy: this.normalizeEnergy(parsed.energy),
                activityConcern: Boolean(parsed.activityConcern),
                summary: parsed.summary?.trim() || 'Voice check-in completed.',
            };
        }
        catch (error) {
            this.logger.warn(`Wellness insight generation failed: ${error instanceof Error ? error.message : String(error)}`);
            return this.fallbackWellnessInsight(transcript);
        }
    }
    fallbackWellnessInsight(transcript) {
        const normalized = transcript.toLowerCase();
        const energy = normalized.includes('tired') || normalized.includes('weak') ? 'low' : 'normal';
        const mood = normalized.includes('sad') || normalized.includes('not great') ? 'negative' : 'neutral';
        return {
            mood,
            energy,
            activityConcern: normalized.includes('walk') && normalized.includes('miss'),
            summary: energy === 'low' ? 'User reported feeling tired.' : 'User completed a voice check-in.',
        };
    }
    normalizeMood(value) {
        return value === 'positive' || value === 'negative' ? value : 'neutral';
    }
    normalizeEnergy(value) {
        return value === 'low' || value === 'high' ? value : 'normal';
    }
};
exports.AIService = AIService;
exports.AIService = AIService = AIService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], AIService);
//# sourceMappingURL=ai.service.js.map
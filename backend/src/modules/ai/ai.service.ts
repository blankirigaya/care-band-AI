import {Injectable, Logger, ServiceUnavailableException} from '@nestjs/common';
import {ConfigService} from '@nestjs/config';
import OpenAI from 'openai';
import {toFile} from 'openai/uploads';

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

@Injectable()
export class AIService {
  private readonly logger = new Logger(AIService.name);
  private readonly client?: OpenAI;
  private readonly model: string;

  constructor(private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');
    this.model = this.configService.get<string>('OPENAI_MODEL', 'gpt-4o');
    this.client = apiKey ? new OpenAI({apiKey}) : undefined;
  }

  isConfigured(): boolean {
    return Boolean(this.client);
  }

  async generateCompanionResponse(transcript: string): Promise<string> {
    return this.generateCompanionResponseWithHistory(transcript, []);
  }

  async transcribeAudio(audioFile: Express.Multer.File): Promise<string> {
    if (!this.client) {
      this.logger.warn('OPENAI_API_KEY is not set. Cannot transcribe audio.');
      throw new ServiceUnavailableException(
        'Real voice transcription is unavailable because OPENAI_API_KEY is not configured.',
      );
    }

    const file = await toFile(audioFile.buffer, audioFile.originalname || 'voice.m4a', {
      type: audioFile.mimetype,
    });

    const transcription = await this.client.audio.transcriptions.create({
      file,
      model: 'whisper-1',
    });

    const transcript = transcription.text.trim();
    if (!transcript) {
      throw new ServiceUnavailableException('Whisper returned an empty transcript. Please try speaking again.');
    }

    return transcript;
  }

  async generateCompanionResponseWithHistory(
    transcript: string,
    history: CompanionHistoryMessage[],
  ): Promise<string> {
    if (!this.client) {
      this.logger.warn('OPENAI_API_KEY is not set. Returning safe fallback response.');
      return 'I hear you. Please take it slowly, drink some water, and let your caregiver know if you feel unwell.';
    }

    const completion = await this.client.chat.completions.create({
      model: this.model,
      messages: [
        {role: 'system', content: SYSTEM_PROMPT},
        ...history.slice(-12),
        {role: 'user', content: transcript},
      ],
      temperature: 0.65,
      max_tokens: 140,
    });

    return (
      completion.choices[0]?.message?.content?.trim() ??
      'I am here with you. Please take it slowly and keep following your routine.'
    );
  }

  async synthesizeSpeech(text: string): Promise<Buffer | null> {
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

  async generateWellnessInsight(transcript: string, response: string): Promise<WellnessInsightResult> {
    if (!this.client) {
      return this.fallbackWellnessInsight(transcript);
    }

    try {
      const completion = await this.client.chat.completions.create({
        model: this.model,
        messages: [
          {
            role: 'system',
            content:
              'Return only JSON with keys mood, energy, activityConcern, summary. ' +
              'mood must be positive, neutral, or negative. energy must be low, normal, or high. ' +
              'Do not diagnose. Do not mention depression. Keep summary concise and observational.',
          },
          {
            role: 'user',
            content: `User transcript: ${transcript}\nAsha response: ${response}`,
          },
        ],
        response_format: {type: 'json_object'},
        temperature: 0.2,
        max_tokens: 120,
      });

      const raw = completion.choices[0]?.message?.content ?? '{}';
      const parsed = JSON.parse(raw) as Partial<WellnessInsightResult>;
      return {
        mood: this.normalizeMood(parsed.mood),
        energy: this.normalizeEnergy(parsed.energy),
        activityConcern: Boolean(parsed.activityConcern),
        summary: parsed.summary?.trim() || 'Voice check-in completed.',
      };
    } catch (error) {
      this.logger.warn(`Wellness insight generation failed: ${error instanceof Error ? error.message : String(error)}`);
      return this.fallbackWellnessInsight(transcript);
    }
  }

  private fallbackWellnessInsight(transcript: string): WellnessInsightResult {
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

  private normalizeMood(value: unknown): WellnessInsightResult['mood'] {
    return value === 'positive' || value === 'negative' ? value : 'neutral';
  }

  private normalizeEnergy(value: unknown): WellnessInsightResult['energy'] {
    return value === 'low' || value === 'high' ? value : 'normal';
  }
}

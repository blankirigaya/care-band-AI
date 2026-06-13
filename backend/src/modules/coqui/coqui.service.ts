import {Injectable, Logger, ServiceUnavailableException} from '@nestjs/common';
import {ConfigService} from '@nestjs/config';
import axios from 'axios';

type CoquiGenerateResponse = {
  filename: string;
  audioUrl: string;
};

@Injectable()
export class CoquiService {
  private readonly logger = new Logger(CoquiService.name);
  private readonly serviceUrl: string;
  private readonly publicBaseUrl: string;

  constructor(private readonly configService: ConfigService) {
    this.serviceUrl = this.configService.get<string>('COQUI_SERVICE_URL', 'http://127.0.0.1:8001').replace(/\/$/, '');
    this.publicBaseUrl = this.configService.get<string>('COQUI_PUBLIC_BASE_URL', 'http://10.0.2.2:8001').replace(/\/$/, '');
  }

  async generateSpeech(text: string): Promise<string> {
    try {
      const {data} = await axios.post<CoquiGenerateResponse>(
        `${this.serviceUrl}/generate`,
        {text},
        {timeout: 120_000},
      );

      return data.audioUrl.startsWith('http')
        ? data.audioUrl
        : `${this.publicBaseUrl}${data.audioUrl}`;
    } catch (error) {
      this.logger.error('Coqui XTTS speech generation failed', error instanceof Error ? error.stack : String(error));
      throw new ServiceUnavailableException('Coqui XTTS voice service is unavailable.');
    }
  }
}

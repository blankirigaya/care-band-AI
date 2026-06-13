import { ConfigService } from '@nestjs/config';
export declare class CoquiService {
    private readonly configService;
    private readonly logger;
    private readonly serviceUrl;
    private readonly publicBaseUrl;
    constructor(configService: ConfigService);
    generateSpeech(text: string): Promise<string>;
}

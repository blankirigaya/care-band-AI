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
var CoquiService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CoquiService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = require("axios");
let CoquiService = CoquiService_1 = class CoquiService {
    constructor(configService) {
        this.configService = configService;
        this.logger = new common_1.Logger(CoquiService_1.name);
        this.serviceUrl = this.configService.get('COQUI_SERVICE_URL', 'http://127.0.0.1:8001').replace(/\/$/, '');
        this.publicBaseUrl = this.configService.get('COQUI_PUBLIC_BASE_URL', 'http://10.0.2.2:8001').replace(/\/$/, '');
    }
    async generateSpeech(text) {
        try {
            const { data } = await axios_1.default.post(`${this.serviceUrl}/generate`, { text }, { timeout: 120_000 });
            return data.audioUrl.startsWith('http')
                ? data.audioUrl
                : `${this.publicBaseUrl}${data.audioUrl}`;
        }
        catch (error) {
            this.logger.error('Coqui XTTS speech generation failed', error instanceof Error ? error.stack : String(error));
            throw new common_1.ServiceUnavailableException('Coqui XTTS voice service is unavailable.');
        }
    }
};
exports.CoquiService = CoquiService;
exports.CoquiService = CoquiService = CoquiService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], CoquiService);
//# sourceMappingURL=coqui.service.js.map
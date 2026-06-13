"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const express = require("express");
const fs_1 = require("fs");
const path_1 = require("path");
const app_module_1 = require("./app.module");
const global_exception_filter_1 = require("./common/filters/global-exception.filter");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    app.enableCors({
        origin: true,
        credentials: true,
    });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.useGlobalFilters(new global_exception_filter_1.GlobalExceptionFilter());
    const ttsDir = (0, path_1.join)(process.cwd(), 'storage', 'tts');
    if (!(0, fs_1.existsSync)(ttsDir)) {
        (0, fs_1.mkdirSync)(ttsDir, { recursive: true });
    }
    app.use('/voice-audio', express.static(ttsDir));
    const port = configService.get('PORT', 3000);
    await app.listen(port);
}
void bootstrap();
//# sourceMappingURL=main.js.map
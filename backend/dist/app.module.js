"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const env_validation_1 = require("./config/env.validation");
const logging_middleware_1 = require("./common/middleware/logging.middleware");
const prisma_module_1 = require("./prisma/prisma.module");
const ai_module_1 = require("./modules/ai/ai.module");
const auth_module_1 = require("./modules/auth/auth.module");
const caregivers_module_1 = require("./modules/caregivers/caregivers.module");
const conversations_module_1 = require("./modules/conversations/conversations.module");
const dashboard_module_1 = require("./modules/dashboard/dashboard.module");
const health_module_1 = require("./modules/health/health.module");
const sos_module_1 = require("./modules/sos/sos.module");
const users_module_1 = require("./modules/users/users.module");
const voice_module_1 = require("./modules/voice/voice.module");
const wellness_module_1 = require("./modules/wellness/wellness.module");
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(logging_middleware_1.LoggingMiddleware).forRoutes('*');
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                validate: env_validation_1.validateEnv,
            }),
            prisma_module_1.PrismaModule,
            ai_module_1.AIModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            caregivers_module_1.CaregiversModule,
            conversations_module_1.ConversationsModule,
            health_module_1.HealthModule,
            voice_module_1.VoiceModule,
            wellness_module_1.WellnessModule,
            sos_module_1.SOSModule,
            dashboard_module_1.DashboardModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map
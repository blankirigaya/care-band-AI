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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VoiceController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const client_1 = require("@prisma/client");
const current_user_decorator_1 = require("../../common/decorators/current-user.decorator");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const create_voice_conversation_dto_1 = require("./dto/create-voice-conversation.dto");
const voice_chat_dto_1 = require("./dto/voice-chat.dto");
const voice_service_1 = require("./voice.service");
const AUDIO_MIME_TYPES = new Set([
    'audio/aac',
    'audio/m4a',
    'audio/mp4',
    'audio/mpeg',
    'audio/ogg',
    'audio/wav',
    'audio/webm',
]);
let VoiceController = class VoiceController {
    constructor(voiceService) {
        this.voiceService = voiceService;
    }
    chat(user, dto, audioFile) {
        if (!audioFile) {
            throw new common_1.BadRequestException('Audio file is required.');
        }
        return this.voiceService.chat(user, dto, audioFile);
    }
    create(dto, audioFile) {
        return this.voiceService.create(dto, audioFile);
    }
    history(userId) {
        return this.voiceService.history(userId);
    }
};
exports.VoiceController = VoiceController;
__decorate([
    (0, common_1.Post)('chat'),
    (0, roles_decorator_1.Roles)(client_1.Role.elder),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('audio', {
        limits: { fileSize: 25 * 1024 * 1024 },
        fileFilter: (_req, file, callback) => {
            callback(null, AUDIO_MIME_TYPES.has(file.mimetype));
        },
    })),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, voice_chat_dto_1.VoiceChatDto, Object]),
    __metadata("design:returntype", void 0)
], VoiceController.prototype, "chat", null);
__decorate([
    (0, common_1.Post)(),
    (0, roles_decorator_1.Roles)(client_1.Role.elder),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('audio', {
        limits: { fileSize: 10 * 1024 * 1024 },
        fileFilter: (_req, file, callback) => {
            callback(null, AUDIO_MIME_TYPES.has(file.mimetype));
        },
    })),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_voice_conversation_dto_1.CreateVoiceConversationDto, Object]),
    __metadata("design:returntype", void 0)
], VoiceController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('history/:userId'),
    (0, roles_decorator_1.Roles)(client_1.Role.elder, client_1.Role.caregiver),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VoiceController.prototype, "history", null);
exports.VoiceController = VoiceController = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('voice'),
    __metadata("design:paramtypes", [voice_service_1.VoiceService])
], VoiceController);
//# sourceMappingURL=voice.controller.js.map
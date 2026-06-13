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
exports.WellnessController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const create_wellness_checkin_dto_1 = require("./dto/create-wellness-checkin.dto");
const wellness_service_1 = require("./wellness.service");
let WellnessController = class WellnessController {
    constructor(wellnessService) {
        this.wellnessService = wellnessService;
    }
    createCheckin(dto) {
        return this.wellnessService.createCheckin(dto);
    }
    history(userId) {
        return this.wellnessService.history(userId);
    }
    prompts() {
        return this.wellnessService.prompts();
    }
};
exports.WellnessController = WellnessController;
__decorate([
    (0, common_1.Post)('checkin'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_wellness_checkin_dto_1.CreateWellnessCheckinDto]),
    __metadata("design:returntype", void 0)
], WellnessController.prototype, "createCheckin", null);
__decorate([
    (0, common_1.Get)('history/:userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], WellnessController.prototype, "history", null);
__decorate([
    (0, common_1.Get)('prompts'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], WellnessController.prototype, "prompts", null);
exports.WellnessController = WellnessController = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.elder, client_1.Role.caregiver),
    (0, common_1.Controller)('wellness'),
    __metadata("design:paramtypes", [wellness_service_1.WellnessService])
], WellnessController);
//# sourceMappingURL=wellness.controller.js.map
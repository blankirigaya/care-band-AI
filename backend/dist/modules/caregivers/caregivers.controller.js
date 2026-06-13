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
exports.CaregiversController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const roles_decorator_1 = require("../../common/decorators/roles.decorator");
const jwt_auth_guard_1 = require("../../common/guards/jwt-auth.guard");
const roles_guard_1 = require("../../common/guards/roles.guard");
const caregivers_service_1 = require("./caregivers.service");
const create_caregiver_dto_1 = require("./dto/create-caregiver.dto");
const link_elder_dto_1 = require("./dto/link-elder.dto");
let CaregiversController = class CaregiversController {
    constructor(caregiversService) {
        this.caregiversService = caregiversService;
    }
    create(dto) {
        return this.caregiversService.create(dto);
    }
    linkElder(dto) {
        return this.caregiversService.linkElder(dto);
    }
    listLinkedElders(userId) {
        return this.caregiversService.listLinkedElders(userId);
    }
    findByUserId(userId) {
        return this.caregiversService.findByUserId(userId);
    }
};
exports.CaregiversController = CaregiversController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_caregiver_dto_1.CreateCaregiverDto]),
    __metadata("design:returntype", void 0)
], CaregiversController.prototype, "create", null);
__decorate([
    (0, common_1.Post)('link-elder'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [link_elder_dto_1.LinkElderDto]),
    __metadata("design:returntype", void 0)
], CaregiversController.prototype, "linkElder", null);
__decorate([
    (0, common_1.Get)(':userId/elders'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CaregiversController.prototype, "listLinkedElders", null);
__decorate([
    (0, common_1.Get)(':userId'),
    __param(0, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CaregiversController.prototype, "findByUserId", null);
exports.CaregiversController = CaregiversController = __decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(client_1.Role.caregiver),
    (0, common_1.Controller)('caregivers'),
    __metadata("design:paramtypes", [caregivers_service_1.CaregiversService])
], CaregiversController);
//# sourceMappingURL=caregivers.controller.js.map
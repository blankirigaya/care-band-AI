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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SOSService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let SOSService = class SOSService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(dto) {
        return this.prisma.sOSEvent.create({
            data: {
                userId: dto.userId,
                message: dto.message,
                timestamp: dto.timestamp ? new Date(dto.timestamp) : new Date(),
            },
        });
    }
    findByUserId(userId) {
        return this.prisma.sOSEvent.findMany({
            where: { userId },
            orderBy: { timestamp: 'desc' },
        });
    }
    recent(userId, take = 5) {
        return this.prisma.sOSEvent.findMany({
            where: { userId },
            orderBy: { timestamp: 'desc' },
            take,
        });
    }
};
exports.SOSService = SOSService;
exports.SOSService = SOSService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SOSService);
//# sourceMappingURL=sos.service.js.map
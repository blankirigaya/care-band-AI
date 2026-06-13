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
exports.CaregiversService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma_service_1 = require("../../prisma/prisma.service");
let CaregiversService = class CaregiversService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(dto) {
        return this.prisma.caregiver.create({ data: dto });
    }
    findByUserId(userId) {
        return this.prisma.caregiver.findUnique({ where: { userId } });
    }
    async linkElder(dto) {
        const [caregiver, elder] = await Promise.all([
            this.prisma.user.findUnique({ where: { id: dto.caregiverId } }),
            this.prisma.user.findUnique({ where: { id: dto.elderId } }),
        ]);
        if (!caregiver || caregiver.role !== client_1.Role.caregiver) {
            throw new common_1.NotFoundException('Caregiver account not found.');
        }
        if (!elder || elder.role !== client_1.Role.elder) {
            throw new common_1.NotFoundException('Elder account not found.');
        }
        const passwordMatches = await bcrypt.compare(dto.elderPassword, elder.passwordHash);
        if (!passwordMatches) {
            throw new common_1.ForbiddenException('Elder ID or password is incorrect.');
        }
        if (caregiver.id === elder.id) {
            throw new common_1.BadRequestException('A caregiver cannot link their own account as an elder.');
        }
        const link = await this.prisma.caregiverElderLink.upsert({
            where: {
                caregiverId_elderId: {
                    caregiverId: caregiver.id,
                    elderId: elder.id,
                },
            },
            create: {
                caregiverId: caregiver.id,
                elderId: elder.id,
            },
            update: {},
            include: {
                elder: {
                    select: { id: true, name: true, email: true, age: true, role: true, createdAt: true },
                },
            },
        });
        return link.elder;
    }
    async listLinkedElders(caregiverId) {
        const caregiver = await this.prisma.user.findUnique({ where: { id: caregiverId } });
        if (!caregiver || caregiver.role !== client_1.Role.caregiver) {
            throw new common_1.NotFoundException('Caregiver account not found.');
        }
        const links = await this.prisma.caregiverElderLink.findMany({
            where: { caregiverId },
            orderBy: { createdAt: 'desc' },
            include: {
                elder: {
                    select: { id: true, name: true, email: true, age: true, role: true, createdAt: true },
                },
            },
        });
        return links.map((link) => link.elder);
    }
    async isLinkedToElder(caregiverId, elderId) {
        const link = await this.prisma.caregiverElderLink.findUnique({
            where: {
                caregiverId_elderId: { caregiverId, elderId },
            },
        });
        return Boolean(link);
    }
};
exports.CaregiversService = CaregiversService;
exports.CaregiversService = CaregiversService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CaregiversService);
//# sourceMappingURL=caregivers.service.js.map
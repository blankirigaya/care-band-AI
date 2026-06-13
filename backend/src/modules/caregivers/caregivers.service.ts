import {BadRequestException, ForbiddenException, Injectable, NotFoundException} from '@nestjs/common';
import {Role} from '@prisma/client';
import * as bcrypt from 'bcrypt';
import {PrismaService} from '../../prisma/prisma.service';
import {CreateCaregiverDto} from './dto/create-caregiver.dto';
import {LinkElderDto} from './dto/link-elder.dto';

@Injectable()
export class CaregiversService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateCaregiverDto) {
    return this.prisma.caregiver.create({data: dto});
  }

  findByUserId(userId: string) {
    return this.prisma.caregiver.findUnique({where: {userId}});
  }

  async linkElder(dto: LinkElderDto) {
    const [caregiver, elder] = await Promise.all([
      this.prisma.user.findUnique({where: {id: dto.caregiverId}}),
      this.prisma.user.findUnique({where: {id: dto.elderId}}),
    ]);

    if (!caregiver || caregiver.role !== Role.caregiver) {
      throw new NotFoundException('Caregiver account not found.');
    }

    if (!elder || elder.role !== Role.elder) {
      throw new NotFoundException('Elder account not found.');
    }

    const passwordMatches = await bcrypt.compare(dto.elderPassword, elder.passwordHash);
    if (!passwordMatches) {
      throw new ForbiddenException('Elder ID or password is incorrect.');
    }

    if (caregiver.id === elder.id) {
      throw new BadRequestException('A caregiver cannot link their own account as an elder.');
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
          select: {id: true, name: true, email: true, age: true, role: true, createdAt: true},
        },
      },
    });

    return link.elder;
  }

  async listLinkedElders(caregiverId: string) {
    const caregiver = await this.prisma.user.findUnique({where: {id: caregiverId}});
    if (!caregiver || caregiver.role !== Role.caregiver) {
      throw new NotFoundException('Caregiver account not found.');
    }

    const links = await this.prisma.caregiverElderLink.findMany({
      where: {caregiverId},
      orderBy: {createdAt: 'desc'},
      include: {
        elder: {
          select: {id: true, name: true, email: true, age: true, role: true, createdAt: true},
        },
      },
    });

    return links.map((link) => link.elder);
  }

  async isLinkedToElder(caregiverId: string, elderId: string) {
    const link = await this.prisma.caregiverElderLink.findUnique({
      where: {
        caregiverId_elderId: {caregiverId, elderId},
      },
    });

    return Boolean(link);
  }
}

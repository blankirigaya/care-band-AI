import {Injectable} from '@nestjs/common';
import {PrismaService} from '../../prisma/prisma.service';
import {CreateWellnessCheckinDto} from './dto/create-wellness-checkin.dto';

@Injectable()
export class WellnessService {
  constructor(private readonly prisma: PrismaService) {}

  createCheckin(dto: CreateWellnessCheckinDto) {
    return this.prisma.wellnessCheckin.create({data: dto});
  }

  history(userId: string) {
    return this.prisma.wellnessCheckin.findMany({
      where: {userId},
      orderBy: {createdAt: 'desc'},
      take: 30,
    });
  }

  prompts() {
    return [
      {period: 'morning', prompt: 'Good morning. How are you feeling today?'},
      {period: 'evening', prompt: 'How was your day?'},
    ];
  }
}

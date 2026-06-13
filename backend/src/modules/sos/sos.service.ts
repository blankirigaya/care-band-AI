import {Injectable} from '@nestjs/common';
import {PrismaService} from '../../prisma/prisma.service';
import {CreateSOSEventDto} from './dto/create-sos-event.dto';

@Injectable()
export class SOSService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateSOSEventDto) {
    return this.prisma.sOSEvent.create({
      data: {
        userId: dto.userId,
        message: dto.message,
        timestamp: dto.timestamp ? new Date(dto.timestamp) : new Date(),
      },
    });
  }

  findByUserId(userId: string) {
    return this.prisma.sOSEvent.findMany({
      where: {userId},
      orderBy: {timestamp: 'desc'},
    });
  }

  recent(userId: string, take = 5) {
    return this.prisma.sOSEvent.findMany({
      where: {userId},
      orderBy: {timestamp: 'desc'},
      take,
    });
  }
}

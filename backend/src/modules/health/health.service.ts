import {Injectable, NotFoundException} from '@nestjs/common';
import {PrismaService} from '../../prisma/prisma.service';
import {CreateHealthRecordDto} from './dto/create-health-record.dto';

@Injectable()
export class HealthService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateHealthRecordDto) {
    return this.prisma.healthRecord.create({
      data: {
        ...dto,
        timestamp: dto.timestamp ? new Date(dto.timestamp) : new Date(),
      },
    });
  }

  findByUserId(userId: string) {
    return this.prisma.healthRecord.findMany({
      where: {userId},
      orderBy: {timestamp: 'desc'},
    });
  }

  async latest(userId: string) {
    const record = await this.prisma.healthRecord.findFirst({
      where: {userId},
      orderBy: {timestamp: 'desc'},
    });

    if (!record) {
      throw new NotFoundException('No health records found for this user.');
    }

    return record;
  }
}

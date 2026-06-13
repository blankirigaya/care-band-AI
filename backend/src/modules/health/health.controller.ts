import {Body, Controller, Get, Param, Post, UseGuards} from '@nestjs/common';
import {Role} from '@prisma/client';
import {Roles} from '../../common/decorators/roles.decorator';
import {JwtAuthGuard} from '../../common/guards/jwt-auth.guard';
import {RolesGuard} from '../../common/guards/roles.guard';
import {CreateHealthRecordDto} from './dto/create-health-record.dto';
import {HealthService} from './health.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Post()
  @Roles(Role.elder)
  create(@Body() dto: CreateHealthRecordDto) {
    return this.healthService.create(dto);
  }

  @Get('latest/:userId')
  @Roles(Role.elder, Role.caregiver)
  latest(@Param('userId') userId: string) {
    return this.healthService.latest(userId);
  }

  @Get(':userId')
  @Roles(Role.elder, Role.caregiver)
  findByUserId(@Param('userId') userId: string) {
    return this.healthService.findByUserId(userId);
  }
}

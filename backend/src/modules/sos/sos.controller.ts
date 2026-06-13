import {Body, Controller, Get, Param, Post, UseGuards} from '@nestjs/common';
import {Role} from '@prisma/client';
import {Roles} from '../../common/decorators/roles.decorator';
import {JwtAuthGuard} from '../../common/guards/jwt-auth.guard';
import {RolesGuard} from '../../common/guards/roles.guard';
import {CreateSOSEventDto} from './dto/create-sos-event.dto';
import {SOSService} from './sos.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('sos')
export class SOSController {
  constructor(private readonly sosService: SOSService) {}

  @Post()
  @Roles(Role.elder)
  create(@Body() dto: CreateSOSEventDto) {
    return this.sosService.create(dto);
  }

  @Get(':userId')
  @Roles(Role.elder, Role.caregiver)
  findByUserId(@Param('userId') userId: string) {
    return this.sosService.findByUserId(userId);
  }
}

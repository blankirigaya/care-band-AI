import {Body, Controller, Get, Param, Post, UseGuards} from '@nestjs/common';
import {Role} from '@prisma/client';
import {Roles} from '../../common/decorators/roles.decorator';
import {JwtAuthGuard} from '../../common/guards/jwt-auth.guard';
import {RolesGuard} from '../../common/guards/roles.guard';
import {CreateWellnessCheckinDto} from './dto/create-wellness-checkin.dto';
import {WellnessService} from './wellness.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.elder, Role.caregiver)
@Controller('wellness')
export class WellnessController {
  constructor(private readonly wellnessService: WellnessService) {}

  @Post('checkin')
  createCheckin(@Body() dto: CreateWellnessCheckinDto) {
    return this.wellnessService.createCheckin(dto);
  }

  @Get('history/:userId')
  history(@Param('userId') userId: string) {
    return this.wellnessService.history(userId);
  }

  @Get('prompts')
  prompts() {
    return this.wellnessService.prompts();
  }
}

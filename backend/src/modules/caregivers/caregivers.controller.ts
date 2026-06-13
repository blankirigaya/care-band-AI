import {Body, Controller, Get, Param, Post, UseGuards} from '@nestjs/common';
import {Role} from '@prisma/client';
import {Roles} from '../../common/decorators/roles.decorator';
import {JwtAuthGuard} from '../../common/guards/jwt-auth.guard';
import {RolesGuard} from '../../common/guards/roles.guard';
import {CaregiversService} from './caregivers.service';
import {CreateCaregiverDto} from './dto/create-caregiver.dto';
import {LinkElderDto} from './dto/link-elder.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.caregiver)
@Controller('caregivers')
export class CaregiversController {
  constructor(private readonly caregiversService: CaregiversService) {}

  @Post()
  create(@Body() dto: CreateCaregiverDto) {
    return this.caregiversService.create(dto);
  }

  @Post('link-elder')
  linkElder(@Body() dto: LinkElderDto) {
    return this.caregiversService.linkElder(dto);
  }

  @Get(':userId/elders')
  listLinkedElders(@Param('userId') userId: string) {
    return this.caregiversService.listLinkedElders(userId);
  }

  @Get(':userId')
  findByUserId(@Param('userId') userId: string) {
    return this.caregiversService.findByUserId(userId);
  }
}

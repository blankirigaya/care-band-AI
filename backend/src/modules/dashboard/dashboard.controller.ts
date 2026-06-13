import {Controller, Get, Param, UseGuards} from '@nestjs/common';
import {Role} from '@prisma/client';
import {CurrentUser} from '../../common/decorators/current-user.decorator';
import {Roles} from '../../common/decorators/roles.decorator';
import {JwtAuthGuard} from '../../common/guards/jwt-auth.guard';
import {RolesGuard} from '../../common/guards/roles.guard';
import {AuthenticatedUser} from '../../common/types/authenticated-user.type';
import {DashboardService} from './dashboard.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.elder, Role.caregiver)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get(':userId')
  getDashboard(@Param('userId') userId: string, @CurrentUser() user: AuthenticatedUser) {
    return this.dashboardService.getDashboard(userId, user);
  }
}

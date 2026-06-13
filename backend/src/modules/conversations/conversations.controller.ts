import {Controller, Get, UseGuards} from '@nestjs/common';
import {Role} from '@prisma/client';
import {CurrentUser} from '../../common/decorators/current-user.decorator';
import {Roles} from '../../common/decorators/roles.decorator';
import {JwtAuthGuard} from '../../common/guards/jwt-auth.guard';
import {RolesGuard} from '../../common/guards/roles.guard';
import {AuthenticatedUser} from '../../common/types/authenticated-user.type';
import {ConversationsService} from './conversations.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.elder)
@Controller('conversations')
export class ConversationsController {
  constructor(private readonly conversationsService: ConversationsService) {}

  @Get()
  getHistory(@CurrentUser() user: AuthenticatedUser) {
    return this.conversationsService.getHistory(user.id);
  }
}

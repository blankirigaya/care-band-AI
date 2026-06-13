import {Controller, Get, Param, UseGuards} from '@nestjs/common';
import {Role} from '@prisma/client';
import {Roles} from '../../common/decorators/roles.decorator';
import {JwtAuthGuard} from '../../common/guards/jwt-auth.guard';
import {RolesGuard} from '../../common/guards/roles.guard';
import {UsersService} from './users.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.elder, Role.caregiver)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.usersService.findById(id);
  }
}

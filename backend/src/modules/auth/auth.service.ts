import {BadRequestException, Injectable, UnauthorizedException} from '@nestjs/common';
import {ConfigService} from '@nestjs/config';
import {JwtService} from '@nestjs/jwt';
import {Role} from '@prisma/client';
import * as bcrypt from 'bcrypt';
import {StringValue} from 'ms';
import {PrismaService} from '../../prisma/prisma.service';
import {LoginDto} from './dto/login.dto';
import {RegisterDto} from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    const email = dto.email.toLowerCase();
    const existingUser = await this.prisma.user.findUnique({where: {email}});
    if (existingUser) {
      throw new BadRequestException('Email is already registered.');
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email,
        passwordHash,
        age: dto.age,
        role: dto.role,
      },
      select: {
        id: true,
        name: true,
        email: true,
        age: true,
        role: true,
        createdAt: true,
      },
    });

    return {
      user,
      accessToken: await this.signToken(user.id, user.email, user.role),
    };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({where: {email: dto.email.toLowerCase()}});
    if (!user) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const passwordMatches = await bcrypt.compare(dto.password, user.passwordHash);
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const {passwordHash: _passwordHash, ...safeUser} = user;
    return {
      user: safeUser,
      accessToken: await this.signToken(user.id, user.email, user.role),
    };
  }

  private async signToken(userId: string, email: string, role: Role) {
    return this.jwtService.signAsync(
      {sub: userId, email, role},
      {
        secret: this.configService.getOrThrow<string>('JWT_SECRET'),
        expiresIn: this.configService.get<string>('JWT_EXPIRES_IN', '7d') as StringValue,
      },
    );
  }
}

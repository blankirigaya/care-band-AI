import {BadRequestException, Body, Controller, Get, Param, Post, UploadedFile, UseGuards, UseInterceptors} from '@nestjs/common';
import {FileInterceptor} from '@nestjs/platform-express';
import {Role} from '@prisma/client';
import {CurrentUser} from '../../common/decorators/current-user.decorator';
import {Roles} from '../../common/decorators/roles.decorator';
import {JwtAuthGuard} from '../../common/guards/jwt-auth.guard';
import {RolesGuard} from '../../common/guards/roles.guard';
import {AuthenticatedUser} from '../../common/types/authenticated-user.type';
import {CreateVoiceConversationDto} from './dto/create-voice-conversation.dto';
import {VoiceChatDto} from './dto/voice-chat.dto';
import {VoiceService} from './voice.service';

const AUDIO_MIME_TYPES = new Set([
  'audio/aac',
  'audio/m4a',
  'audio/mp4',
  'audio/mpeg',
  'audio/ogg',
  'audio/wav',
  'audio/webm',
]);

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('voice')
export class VoiceController {
  constructor(private readonly voiceService: VoiceService) {}

  @Post('chat')
  @Roles(Role.elder)
  @UseInterceptors(
    FileInterceptor('audio', {
      limits: {fileSize: 25 * 1024 * 1024},
      fileFilter: (_req, file, callback) => {
        callback(null, AUDIO_MIME_TYPES.has(file.mimetype));
      },
    }),
  )
  chat(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: VoiceChatDto,
    @UploadedFile() audioFile?: Express.Multer.File,
  ) {
    if (!audioFile) {
      throw new BadRequestException('Audio file is required.');
    }

    return this.voiceService.chat(user, dto, audioFile);
  }

  @Post()
  @Roles(Role.elder)
  @UseInterceptors(
    FileInterceptor('audio', {
      limits: {fileSize: 10 * 1024 * 1024},
      fileFilter: (_req, file, callback) => {
        callback(null, AUDIO_MIME_TYPES.has(file.mimetype));
      },
    }),
  )
  create(
    @Body() dto: CreateVoiceConversationDto,
    @UploadedFile() audioFile?: Express.Multer.File,
  ) {
    return this.voiceService.create(dto, audioFile);
  }

  @Get('history/:userId')
  @Roles(Role.elder, Role.caregiver)
  history(@Param('userId') userId: string) {
    return this.voiceService.history(userId);
  }
}

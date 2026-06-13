import {Injectable} from '@nestjs/common';
import {PrismaService} from '../../prisma/prisma.service';

@Injectable()
export class ConversationsService {
  constructor(private readonly prisma: PrismaService) {}

  async getOrCreate(userId: string, conversationId?: string) {
    if (conversationId) {
      const existing = await this.prisma.conversation.findFirst({
        where: {id: conversationId, userId},
      });
      if (existing) return existing;
    }

    return this.prisma.conversation.create({
      data: {
        userId,
        title: 'Asha Companion Chat',
      },
    });
  }

  getHistory(userId: string) {
    return this.prisma.conversation.findMany({
      where: {userId},
      orderBy: {updatedAt: 'desc'},
      include: {
        messages: {
          orderBy: {createdAt: 'asc'},
        },
      },
    });
  }

  getRecentMessages(conversationId: string, take = 12) {
    return this.prisma.message.findMany({
      where: {conversationId},
      orderBy: {createdAt: 'desc'},
      take,
    });
  }

  addMessage(
    userId: string,
    conversationId: string,
    role: 'user' | 'assistant',
    content: string,
    audioUrl?: string | null,
  ) {
    return this.prisma.message.create({
      data: {
        userId,
        conversationId,
        role,
        content,
        audioUrl,
      },
    });
  }
}

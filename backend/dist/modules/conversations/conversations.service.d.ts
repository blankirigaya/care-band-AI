import { PrismaService } from '../../prisma/prisma.service';
export declare class ConversationsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getOrCreate(userId: string, conversationId?: string): Promise<{
        id: string;
        createdAt: Date;
        userId: string;
        title: string | null;
        updatedAt: Date;
    }>;
    getHistory(userId: string): import(".prisma/client").Prisma.PrismaPromise<({
        messages: {
            id: string;
            role: import(".prisma/client").$Enums.MessageRole;
            createdAt: Date;
            userId: string;
            conversationId: string;
            content: string;
            audioUrl: string | null;
        }[];
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        title: string | null;
        updatedAt: Date;
    })[]>;
    getRecentMessages(conversationId: string, take?: number): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        role: import(".prisma/client").$Enums.MessageRole;
        createdAt: Date;
        userId: string;
        conversationId: string;
        content: string;
        audioUrl: string | null;
    }[]>;
    addMessage(userId: string, conversationId: string, role: 'user' | 'assistant', content: string, audioUrl?: string | null): import(".prisma/client").Prisma.Prisma__MessageClient<{
        id: string;
        role: import(".prisma/client").$Enums.MessageRole;
        createdAt: Date;
        userId: string;
        conversationId: string;
        content: string;
        audioUrl: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}

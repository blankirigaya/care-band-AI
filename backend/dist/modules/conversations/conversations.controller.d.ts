import { AuthenticatedUser } from '../../common/types/authenticated-user.type';
import { ConversationsService } from './conversations.service';
export declare class ConversationsController {
    private readonly conversationsService;
    constructor(conversationsService: ConversationsService);
    getHistory(user: AuthenticatedUser): import(".prisma/client").Prisma.PrismaPromise<({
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
}

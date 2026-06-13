import { PrismaService } from '../../prisma/prisma.service';
import { CreateWellnessCheckinDto } from './dto/create-wellness-checkin.dto';
export declare class WellnessService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createCheckin(dto: CreateWellnessCheckinDto): import(".prisma/client").Prisma.Prisma__WellnessCheckinClient<{
        id: string;
        createdAt: Date;
        userId: string;
        prompt: string;
        response: string | null;
        period: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    history(userId: string): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        userId: string;
        prompt: string;
        response: string | null;
        period: string;
    }[]>;
    prompts(): {
        period: string;
        prompt: string;
    }[];
}

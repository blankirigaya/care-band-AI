import { PrismaService } from '../../prisma/prisma.service';
import { CreateSOSEventDto } from './dto/create-sos-event.dto';
export declare class SOSService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateSOSEventDto): import(".prisma/client").Prisma.Prisma__SOSEventClient<{
        message: string;
        id: string;
        userId: string;
        timestamp: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findByUserId(userId: string): import(".prisma/client").Prisma.PrismaPromise<{
        message: string;
        id: string;
        userId: string;
        timestamp: Date;
    }[]>;
    recent(userId: string, take?: number): import(".prisma/client").Prisma.PrismaPromise<{
        message: string;
        id: string;
        userId: string;
        timestamp: Date;
    }[]>;
}

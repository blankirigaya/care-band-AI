import { CreateSOSEventDto } from './dto/create-sos-event.dto';
import { SOSService } from './sos.service';
export declare class SOSController {
    private readonly sosService;
    constructor(sosService: SOSService);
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
}

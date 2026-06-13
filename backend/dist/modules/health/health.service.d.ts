import { PrismaService } from '../../prisma/prisma.service';
import { CreateHealthRecordDto } from './dto/create-health-record.dto';
export declare class HealthService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(dto: CreateHealthRecordDto): import(".prisma/client").Prisma.Prisma__HealthRecordClient<{
        id: string;
        userId: string;
        heartRate: number;
        steps: number;
        sleepHours: number;
        batteryLevel: number;
        timestamp: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findByUserId(userId: string): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        userId: string;
        heartRate: number;
        steps: number;
        sleepHours: number;
        batteryLevel: number;
        timestamp: Date;
    }[]>;
    latest(userId: string): Promise<{
        id: string;
        userId: string;
        heartRate: number;
        steps: number;
        sleepHours: number;
        batteryLevel: number;
        timestamp: Date;
    }>;
}

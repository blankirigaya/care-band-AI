import { CreateHealthRecordDto } from './dto/create-health-record.dto';
import { HealthService } from './health.service';
export declare class HealthController {
    private readonly healthService;
    constructor(healthService: HealthService);
    create(dto: CreateHealthRecordDto): import(".prisma/client").Prisma.Prisma__HealthRecordClient<{
        id: string;
        userId: string;
        heartRate: number;
        steps: number;
        sleepHours: number;
        batteryLevel: number;
        timestamp: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    latest(userId: string): Promise<{
        id: string;
        userId: string;
        heartRate: number;
        steps: number;
        sleepHours: number;
        batteryLevel: number;
        timestamp: Date;
    }>;
    findByUserId(userId: string): import(".prisma/client").Prisma.PrismaPromise<{
        id: string;
        userId: string;
        heartRate: number;
        steps: number;
        sleepHours: number;
        batteryLevel: number;
        timestamp: Date;
    }[]>;
}

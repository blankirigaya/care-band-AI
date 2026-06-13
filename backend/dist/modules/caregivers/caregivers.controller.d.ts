import { CaregiversService } from './caregivers.service';
import { CreateCaregiverDto } from './dto/create-caregiver.dto';
import { LinkElderDto } from './dto/link-elder.dto';
export declare class CaregiversController {
    private readonly caregiversService;
    constructor(caregiversService: CaregiversService);
    create(dto: CreateCaregiverDto): import(".prisma/client").Prisma.Prisma__CaregiverClient<{
        name: string;
        id: string;
        userId: string;
        phone: string;
        relationship: string;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    linkElder(dto: LinkElderDto): Promise<{
        name: string;
        id: string;
        email: string;
        age: number | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
    }>;
    listLinkedElders(userId: string): Promise<{
        name: string;
        id: string;
        email: string;
        age: number | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
    }[]>;
    findByUserId(userId: string): import(".prisma/client").Prisma.Prisma__CaregiverClient<{
        name: string;
        id: string;
        userId: string;
        phone: string;
        relationship: string;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}

import { PrismaService } from '../../prisma/prisma.service';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findById(id: string): Promise<{
        name: string;
        id: string;
        email: string;
        age: number | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
    }>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        name: string;
        id: string;
        email: string;
        age: number | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
    }[]>;
}

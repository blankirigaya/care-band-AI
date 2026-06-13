import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        name: string;
        id: string;
        email: string;
        age: number | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
    }[]>;
    findById(id: string): Promise<{
        name: string;
        id: string;
        email: string;
        age: number | null;
        role: import(".prisma/client").$Enums.Role;
        createdAt: Date;
    }>;
}

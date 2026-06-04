import { RentalRequest } from '../../rental-requests/entities/rental-request.entity';
export declare enum UserRole {
    CUSTOMER = "customer",
    ADMIN = "admin"
}
export declare class User {
    id: string;
    email: string;
    name: string;
    googleId: string;
    picture: string;
    role: UserRole;
    rentalRequests: RentalRequest[];
    createdAt: Date;
    updatedAt: Date;
}

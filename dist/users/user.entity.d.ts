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
    createdAt: Date;
    updatedAt: Date;
}

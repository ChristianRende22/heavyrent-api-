import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
export declare class AuthService {
    private usersService;
    private jwtService;
    constructor(usersService: UsersService, jwtService: JwtService);
    validateGoogleUser(profile: {
        googleId: string;
        email: string;
        name: string;
        picture: string;
    }): Promise<import("../users/user.entity").User>;
    login(user: any): Promise<{
        access_token: string;
        user: {
            id: any;
            email: any;
            name: any;
            role: any;
            picture: any;
        };
    }>;
}

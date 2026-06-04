import { User } from '../../users/entities/user.entity';
import { RentalRequest } from '../../rental-requests/entities/rental-request.entity';
export declare class Machine {
    id: string;
    name: string;
    description: string;
    available: boolean;
    createdBy: User;
    rentalRequests: RentalRequest[];
    createdAt: Date;
    updatedAt: Date;
}

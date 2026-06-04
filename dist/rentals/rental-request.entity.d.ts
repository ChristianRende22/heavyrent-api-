import { User } from '../users/user.entity';
import { Machine } from '../machines/machine.entity';
export declare enum RentalStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected"
}
export declare class RentalRequest {
    id: string;
    machine: Machine;
    user: User;
    startDate: string;
    endDate: string;
    status: RentalStatus;
    createdAt: Date;
    updatedAt: Date;
}

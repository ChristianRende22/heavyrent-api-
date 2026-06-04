import { User } from '../users/user.entity';
export declare enum MachineStatus {
    DISPONIBLE = "disponible",
    NO_DISPONIBLE = "no_disponible",
    EN_TALLER = "en_taller"
}
export declare class Machine {
    id: string;
    name: string;
    description: string;
    available: boolean;
    status: MachineStatus;
    price: number;
    createdBy: User;
    createdAt: Date;
    updatedAt: Date;
}

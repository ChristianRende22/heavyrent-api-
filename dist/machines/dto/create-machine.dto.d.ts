import { MachineStatus } from '../machine.entity';
export declare class CreateMachineDto {
    name: string;
    description: string;
    price: number;
    available?: boolean;
    status?: MachineStatus;
}

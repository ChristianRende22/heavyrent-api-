import { MachineStatus } from '../machine.entity';
export declare class UpdateMachineDto {
    name?: string;
    description?: string;
    available?: boolean;
    status?: MachineStatus;
}

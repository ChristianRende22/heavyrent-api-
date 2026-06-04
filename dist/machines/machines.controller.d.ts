import { MachinesService } from './machines.service';
import { CreateMachineDto } from './dto/create-machine.dto';
import { UpdateMachineDto } from './dto/update-machine.dto';
export declare class MachinesController {
    private readonly machinesService;
    constructor(machinesService: MachinesService);
    findAll(): Promise<import("./machine.entity").Machine[]>;
    findOne(id: string): Promise<import("./machine.entity").Machine>;
    create(dto: CreateMachineDto, req: any): Promise<import("./machine.entity").Machine>;
    update(id: string, dto: UpdateMachineDto): Promise<import("./machine.entity").Machine>;
    remove(id: string): Promise<void>;
}

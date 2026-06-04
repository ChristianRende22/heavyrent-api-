import { Repository } from 'typeorm';
import { Machine } from './machine.entity';
import { CreateMachineDto } from './dto/create-machine.dto';
import { UpdateMachineDto } from './dto/update-machine.dto';
import { User } from '../users/user.entity';
import { RentalRequest } from '../rentals/rental-request.entity';
export declare class MachinesService {
    private machinesRepo;
    private rentalRepo;
    constructor(machinesRepo: Repository<Machine>, rentalRepo: Repository<RentalRequest>);
    create(dto: CreateMachineDto, user: User): Promise<Machine>;
    findAll(): Promise<Machine[]>;
    findOne(id: string): Promise<Machine>;
    update(id: string, dto: UpdateMachineDto): Promise<Machine>;
    remove(id: string): Promise<void>;
}

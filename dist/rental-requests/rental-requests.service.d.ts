import { Repository } from 'typeorm';
import { RentalRequest, RentalStatus } from './entities/rental-request.entity';
import { CreateRentalRequestDto } from './dto/create-rental-request.dto';
import { User } from '../users/entities/user.entity';
export declare class RentalRequestsService {
    private rentalRepo;
    constructor(rentalRepo: Repository<RentalRequest>);
    create(dto: CreateRentalRequestDto, user: User): Promise<RentalRequest>;
    findAll(): Promise<RentalRequest[]>;
    findByUser(userId: string): Promise<RentalRequest[]>;
    findOne(id: string, user: User): Promise<RentalRequest>;
    updateStatus(id: string, status: RentalStatus): Promise<RentalRequest>;
}

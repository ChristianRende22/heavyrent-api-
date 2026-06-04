import { Repository } from 'typeorm';
import { RentalRequest, RentalStatus } from './rental-request.entity';
import { CreateRentalRequestDto } from './dto/create-rental-request.dto';
import { User } from '../users/user.entity';
import { Machine } from '../machines/machine.entity';
import { StripeService } from '../stripe/stripe.service';
export declare class RentalsService {
    private rentalRepo;
    private machineRepo;
    private stripeService;
    constructor(rentalRepo: Repository<RentalRequest>, machineRepo: Repository<Machine>, stripeService: StripeService);
    create(dto: CreateRentalRequestDto, user: User): Promise<any>;
    findAll(): Promise<RentalRequest[]>;
    findByUser(userId: string): Promise<RentalRequest[]>;
    findOne(id: string, user: User): Promise<RentalRequest>;
    updateStatus(id: string, status: RentalStatus): Promise<RentalRequest>;
}

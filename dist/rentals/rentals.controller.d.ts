import { RentalsService } from './rentals.service';
import { CreateRentalRequestDto } from './dto/create-rental-request.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
export declare class RentalsController {
    private readonly rentalsService;
    constructor(rentalsService: RentalsService);
    create(dto: CreateRentalRequestDto, req: any): Promise<any>;
    findMy(req: any): Promise<import("./rental-request.entity").RentalRequest[]>;
    findAll(): Promise<import("./rental-request.entity").RentalRequest[]>;
    findOne(id: string, req: any): Promise<import("./rental-request.entity").RentalRequest>;
    updateStatus(id: string, dto: UpdateStatusDto): Promise<import("./rental-request.entity").RentalRequest>;
}

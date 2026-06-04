import { RentalRequestsService } from './rental-requests.service';
import { CreateRentalRequestDto } from './dto/create-rental-request.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
export declare class RentalRequestsController {
    private readonly rentalRequestsService;
    constructor(rentalRequestsService: RentalRequestsService);
    create(dto: CreateRentalRequestDto, req: any): Promise<import("./entities/rental-request.entity").RentalRequest>;
    findMy(req: any): Promise<import("./entities/rental-request.entity").RentalRequest[]>;
    findAll(): Promise<import("./entities/rental-request.entity").RentalRequest[]>;
    findOne(id: string, req: any): Promise<import("./entities/rental-request.entity").RentalRequest>;
    updateStatus(id: string, dto: UpdateStatusDto): Promise<import("./entities/rental-request.entity").RentalRequest>;
}

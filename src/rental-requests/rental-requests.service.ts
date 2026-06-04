import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RentalRequest, RentalStatus } from './entities/rental-request.entity';
import { CreateRentalRequestDto } from './dto/create-rental-request.dto';
import { User, UserRole } from '../users/entities/user.entity';

@Injectable()
export class RentalRequestsService {
  constructor(
    @InjectRepository(RentalRequest)
    private rentalRepo: Repository<RentalRequest>,
  ) {}

  async create(dto: CreateRentalRequestDto, user: User): Promise<RentalRequest> {
    const request = this.rentalRepo.create({
      machine: { id: dto.machine } as any,
      user,
      startDate: dto.startDate,
      endDate: dto.endDate,
    });
    return this.rentalRepo.save(request);
  }

  // Admin: ver todas
  async findAll(): Promise<RentalRequest[]> {
    return this.rentalRepo.find();
  }

  // Customer: ver solo las suyas
  async findByUser(userId: string): Promise<RentalRequest[]> {
    return this.rentalRepo.find({ where: { user: { id: userId } } });
  }

  async findOne(id: string, user: User): Promise<RentalRequest> {
    const request = await this.rentalRepo.findOne({ where: { id } });
    if (!request) throw new NotFoundException(`Solicitud ${id} no encontrada`);

    if (user.role === UserRole.CUSTOMER && request.user?.id !== user.id) {
      throw new ForbiddenException('No tienes acceso a esta solicitud');
    }

    return request;
  }

  async updateStatus(id: string, status: RentalStatus): Promise<RentalRequest> {
    const request = await this.rentalRepo.findOne({ where: { id } });
    if (!request) throw new NotFoundException(`Solicitud ${id} no encontrada`);
    request.status = status;
    return this.rentalRepo.save(request);
  }
}

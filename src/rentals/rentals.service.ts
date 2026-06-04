import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RentalRequest, RentalStatus } from './rental-request.entity';
import { CreateRentalRequestDto } from './dto/create-rental-request.dto';
import { User, UserRole } from '../users/user.entity';
import { Machine } from '../machines/machine.entity';
import { StripeService } from '../stripe/stripe.service';

@Injectable()
export class RentalsService {
  constructor(
    @InjectRepository(RentalRequest)
    private rentalRepo: Repository<RentalRequest>,
    @InjectRepository(Machine)
    private machineRepo: Repository<Machine>,
    private stripeService: StripeService,
  ) {}

  async create(dto: CreateRentalRequestDto, user: User): Promise<any> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(dto.startDate);
    const end = new Date(dto.endDate);

    if (start < today) throw new BadRequestException('La fecha de inicio no puede ser una fecha pasada');
    if (end < start) throw new BadRequestException('La fecha de fin debe ser posterior a la fecha de inicio');

    const machine = await this.machineRepo.findOne({ where: { id: dto.machine } });
    if (!machine) throw new NotFoundException('Maquina no encontrada');

    const payment = await this.stripeService.createPaymentIntent(Number(machine.price));

    const request = this.rentalRepo.create({
      machine: { id: dto.machine } as any,
      user,
      startDate: dto.startDate,
      endDate: dto.endDate,
    });
    const saved = await this.rentalRepo.save(request);

    return {
      rental: saved,
      payment: {
        clientSecret: payment.clientSecret,
        abonoAmount: payment.amount,
        currency: 'USD',
        message: `Abono del 10% requerido: $${payment.amount} USD`,
      },
    };
  }

  async findAll(): Promise<RentalRequest[]> {
    return this.rentalRepo.find();
  }

  async findByUser(userId: string): Promise<RentalRequest[]> {
    return this.rentalRepo.find({ where: { user: { id: userId } } });
  }

  async findOne(id: string, user: User): Promise<RentalRequest> {
    const request = await this.rentalRepo.findOne({ where: { id } });
    if (!request) throw new NotFoundException('Solicitud no encontrada');
    if (user.role === UserRole.CUSTOMER && request.user?.id !== user.id)
      throw new ForbiddenException('No tienes acceso a esta solicitud');
    return request;
  }

  async updateStatus(id: string, status: RentalStatus): Promise<RentalRequest> {
    const request = await this.rentalRepo.findOne({ where: { id } });
    if (!request) throw new NotFoundException('Solicitud no encontrada');
    request.status = status;
    return this.rentalRepo.save(request);
  }
}

import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Machine } from './machine.entity';
import { CreateMachineDto } from './dto/create-machine.dto';
import { UpdateMachineDto } from './dto/update-machine.dto';
import { User } from '../users/user.entity';
import { RentalRequest, RentalStatus } from '../rentals/rental-request.entity';

@Injectable()
export class MachinesService {
  constructor(
    @InjectRepository(Machine)
    private machinesRepo: Repository<Machine>,
    @InjectRepository(RentalRequest)
    private rentalRepo: Repository<RentalRequest>,
  ) {}

  async create(dto: CreateMachineDto, user: User): Promise<Machine> {
    const machine = this.machinesRepo.create({ ...dto, createdBy: user });
    return this.machinesRepo.save(machine);
  }

  async findAll(): Promise<Machine[]> {
    return this.machinesRepo.find({ where: { available: true } });
  }

  async findOne(id: string): Promise<Machine> {
    const machine = await this.machinesRepo.findOne({ where: { id } });
    if (!machine) throw new NotFoundException(`Maquina ${id} no encontrada`);
    return machine;
  }

  async update(id: string, dto: UpdateMachineDto): Promise<Machine> {
    await this.findOne(id);
    await this.machinesRepo.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    const machine = await this.findOne(id);

    // Requerimiento: no se puede eliminar si tiene reserva activa
    const activeRental = await this.rentalRepo.findOne({
      where: [
        { machine: { id }, status: RentalStatus.PENDING },
        { machine: { id }, status: RentalStatus.APPROVED },
      ],
    });

    if (activeRental) {
      throw new BadRequestException(
        'No se puede eliminar la maquina porque tiene una reserva activa',
      );
    }

    await this.machinesRepo.remove(machine);
  }
}

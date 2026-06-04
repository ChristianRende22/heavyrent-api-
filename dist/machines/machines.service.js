"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MachinesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const machine_entity_1 = require("./machine.entity");
const rental_request_entity_1 = require("../rentals/rental-request.entity");
let MachinesService = class MachinesService {
    constructor(machinesRepo, rentalRepo) {
        this.machinesRepo = machinesRepo;
        this.rentalRepo = rentalRepo;
    }
    async create(dto, user) {
        const machine = this.machinesRepo.create({ ...dto, createdBy: user });
        return this.machinesRepo.save(machine);
    }
    async findAll() {
        return this.machinesRepo.find({ where: { available: true } });
    }
    async findOne(id) {
        const machine = await this.machinesRepo.findOne({ where: { id } });
        if (!machine)
            throw new common_1.NotFoundException(`Maquina ${id} no encontrada`);
        return machine;
    }
    async update(id, dto) {
        await this.findOne(id);
        await this.machinesRepo.update(id, dto);
        return this.findOne(id);
    }
    async remove(id) {
        const machine = await this.findOne(id);
        const activeRental = await this.rentalRepo.findOne({
            where: [
                { machine: { id }, status: rental_request_entity_1.RentalStatus.PENDING },
                { machine: { id }, status: rental_request_entity_1.RentalStatus.APPROVED },
            ],
        });
        if (activeRental) {
            throw new common_1.BadRequestException('No se puede eliminar la maquina porque tiene una reserva activa');
        }
        await this.machinesRepo.remove(machine);
    }
};
exports.MachinesService = MachinesService;
exports.MachinesService = MachinesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(machine_entity_1.Machine)),
    __param(1, (0, typeorm_1.InjectRepository)(rental_request_entity_1.RentalRequest)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], MachinesService);
//# sourceMappingURL=machines.service.js.map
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
exports.RentalsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const rental_request_entity_1 = require("./rental-request.entity");
const user_entity_1 = require("../users/user.entity");
const machine_entity_1 = require("../machines/machine.entity");
const stripe_service_1 = require("../stripe/stripe.service");
let RentalsService = class RentalsService {
    constructor(rentalRepo, machineRepo, stripeService) {
        this.rentalRepo = rentalRepo;
        this.machineRepo = machineRepo;
        this.stripeService = stripeService;
    }
    async create(dto, user) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const start = new Date(dto.startDate);
        const end = new Date(dto.endDate);
        if (start < today)
            throw new common_1.BadRequestException('La fecha de inicio no puede ser una fecha pasada');
        if (end < start)
            throw new common_1.BadRequestException('La fecha de fin debe ser posterior a la fecha de inicio');
        const machine = await this.machineRepo.findOne({ where: { id: dto.machine } });
        if (!machine)
            throw new common_1.NotFoundException('Maquina no encontrada');
        const payment = await this.stripeService.createPaymentIntent(Number(machine.price));
        const request = this.rentalRepo.create({
            machine: { id: dto.machine },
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
    async findAll() {
        return this.rentalRepo.find();
    }
    async findByUser(userId) {
        return this.rentalRepo.find({ where: { user: { id: userId } } });
    }
    async findOne(id, user) {
        const request = await this.rentalRepo.findOne({ where: { id } });
        if (!request)
            throw new common_1.NotFoundException('Solicitud no encontrada');
        if (user.role === user_entity_1.UserRole.CUSTOMER && request.user?.id !== user.id)
            throw new common_1.ForbiddenException('No tienes acceso a esta solicitud');
        return request;
    }
    async updateStatus(id, status) {
        const request = await this.rentalRepo.findOne({ where: { id } });
        if (!request)
            throw new common_1.NotFoundException('Solicitud no encontrada');
        request.status = status;
        return this.rentalRepo.save(request);
    }
};
exports.RentalsService = RentalsService;
exports.RentalsService = RentalsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(rental_request_entity_1.RentalRequest)),
    __param(1, (0, typeorm_1.InjectRepository)(machine_entity_1.Machine)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        stripe_service_1.StripeService])
], RentalsService);
//# sourceMappingURL=rentals.service.js.map
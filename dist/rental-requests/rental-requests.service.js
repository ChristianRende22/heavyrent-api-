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
exports.RentalRequestsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const rental_request_entity_1 = require("./entities/rental-request.entity");
const user_entity_1 = require("../users/entities/user.entity");
let RentalRequestsService = class RentalRequestsService {
    constructor(rentalRepo) {
        this.rentalRepo = rentalRepo;
    }
    async create(dto, user) {
        const request = this.rentalRepo.create({
            machine: { id: dto.machine },
            user,
            startDate: dto.startDate,
            endDate: dto.endDate,
        });
        return this.rentalRepo.save(request);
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
            throw new common_1.NotFoundException(`Solicitud ${id} no encontrada`);
        if (user.role === user_entity_1.UserRole.CUSTOMER && request.user?.id !== user.id) {
            throw new common_1.ForbiddenException('No tienes acceso a esta solicitud');
        }
        return request;
    }
    async updateStatus(id, status) {
        const request = await this.rentalRepo.findOne({ where: { id } });
        if (!request)
            throw new common_1.NotFoundException(`Solicitud ${id} no encontrada`);
        request.status = status;
        return this.rentalRepo.save(request);
    }
};
exports.RentalRequestsService = RentalRequestsService;
exports.RentalRequestsService = RentalRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(rental_request_entity_1.RentalRequest)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], RentalRequestsService);
//# sourceMappingURL=rental-requests.service.js.map
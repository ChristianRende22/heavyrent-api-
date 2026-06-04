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
exports.RentalRequestsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const rental_requests_service_1 = require("./rental-requests.service");
const create_rental_request_dto_1 = require("./dto/create-rental-request.dto");
const update_status_dto_1 = require("./dto/update-status.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const user_entity_1 = require("../users/entities/user.entity");
let RentalRequestsController = class RentalRequestsController {
    constructor(rentalRequestsService) {
        this.rentalRequestsService = rentalRequestsService;
    }
    create(dto, req) {
        return this.rentalRequestsService.create(dto, req.user);
    }
    findMy(req) {
        return this.rentalRequestsService.findByUser(req.user.id);
    }
    findAll() {
        return this.rentalRequestsService.findAll();
    }
    findOne(id, req) {
        return this.rentalRequestsService.findOne(id, req.user);
    }
    updateStatus(id, dto) {
        return this.rentalRequestsService.updateStatus(id, dto.status);
    }
};
exports.RentalRequestsController = RentalRequestsController;
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Solicitar alquiler de una máquina' }),
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_rental_request_dto_1.CreateRentalRequestDto, Object]),
    __metadata("design:returntype", void 0)
], RentalRequestsController.prototype, "create", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Ver mis solicitudes' }),
    (0, common_1.Get)('my'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], RentalRequestsController.prototype, "findMy", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Ver todas las solicitudes (solo admin)' }),
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.ADMIN),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RentalRequestsController.prototype, "findAll", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Ver detalle de una solicitud' }),
    (0, swagger_1.ApiParam)({ name: 'id' }),
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], RentalRequestsController.prototype, "findOne", null);
__decorate([
    (0, swagger_1.ApiOperation)({ summary: 'Aprobar o rechazar solicitud (solo admin)' }),
    (0, swagger_1.ApiParam)({ name: 'id' }),
    (0, common_1.Patch)(':id/status'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)(user_entity_1.UserRole.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_status_dto_1.UpdateStatusDto]),
    __metadata("design:returntype", void 0)
], RentalRequestsController.prototype, "updateStatus", null);
exports.RentalRequestsController = RentalRequestsController = __decorate([
    (0, swagger_1.ApiTags)('Rental Requests'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('rental-requests'),
    __metadata("design:paramtypes", [rental_requests_service_1.RentalRequestsService])
], RentalRequestsController);
//# sourceMappingURL=rental-requests.controller.js.map
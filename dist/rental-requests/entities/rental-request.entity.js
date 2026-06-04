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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RentalRequest = exports.RentalStatus = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../users/entities/user.entity");
const machine_entity_1 = require("../../machines/entities/machine.entity");
var RentalStatus;
(function (RentalStatus) {
    RentalStatus["PENDING"] = "pending";
    RentalStatus["APPROVED"] = "approved";
    RentalStatus["REJECTED"] = "rejected";
})(RentalStatus || (exports.RentalStatus = RentalStatus = {}));
let RentalRequest = class RentalRequest {
};
exports.RentalRequest = RentalRequest;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], RentalRequest.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => machine_entity_1.Machine, (machine) => machine.rentalRequests, { eager: true }),
    (0, typeorm_1.JoinColumn)({ name: 'machineId' }),
    __metadata("design:type", machine_entity_1.Machine)
], RentalRequest.prototype, "machine", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, (user) => user.rentalRequests, { eager: true }),
    (0, typeorm_1.JoinColumn)({ name: 'userId' }),
    __metadata("design:type", user_entity_1.User)
], RentalRequest.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], RentalRequest.prototype, "startDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], RentalRequest.prototype, "endDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: RentalStatus, default: RentalStatus.PENDING }),
    __metadata("design:type", String)
], RentalRequest.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], RentalRequest.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], RentalRequest.prototype, "updatedAt", void 0);
exports.RentalRequest = RentalRequest = __decorate([
    (0, typeorm_1.Entity)('rental_requests')
], RentalRequest);
//# sourceMappingURL=rental-request.entity.js.map
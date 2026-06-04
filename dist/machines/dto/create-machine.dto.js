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
exports.CreateMachineDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const machine_entity_1 = require("../machine.entity");
class CreateMachineDto {
}
exports.CreateMachineDto = CreateMachineDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Excavadora CAT 320' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMachineDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Excavadora de cadenas para trabajo pesado' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMachineDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 500.00, description: 'Precio de alquiler en USD' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateMachineDto.prototype, "price", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: true }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateMachineDto.prototype, "available", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: machine_entity_1.MachineStatus, default: machine_entity_1.MachineStatus.DISPONIBLE }),
    (0, class_validator_1.IsEnum)(machine_entity_1.MachineStatus),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateMachineDto.prototype, "status", void 0);
//# sourceMappingURL=create-machine.dto.js.map
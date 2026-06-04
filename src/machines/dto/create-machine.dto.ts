import { IsString, IsBoolean, IsOptional, IsEnum, IsNumber, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MachineStatus } from '../machine.entity';

export class CreateMachineDto {
  @ApiProperty({ example: 'Excavadora CAT 320' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'Excavadora de cadenas para trabajo pesado' })
  @IsString()
  description: string;

  @ApiProperty({ example: 500.00, description: 'Precio de alquiler en USD' })
  @IsNumber()
  @Min(0)
  price: number;

  @ApiPropertyOptional({ default: true })
  @IsBoolean()
  @IsOptional()
  available?: boolean;

  @ApiPropertyOptional({ enum: MachineStatus, default: MachineStatus.DISPONIBLE })
  @IsEnum(MachineStatus)
  @IsOptional()
  status?: MachineStatus;
}

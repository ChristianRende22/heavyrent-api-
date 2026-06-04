import { IsString, IsBoolean, IsOptional, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { MachineStatus } from '../machine.entity';

export class UpdateMachineDto {
  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  available?: boolean;

  @ApiPropertyOptional({ enum: MachineStatus, example: MachineStatus.EN_TALLER })
  @IsEnum(MachineStatus)
  @IsOptional()
  status?: MachineStatus;
}

import { IsString, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRentalRequestDto {
  @ApiProperty({ example: '6650a1b2c3d4e5f678901234', description: 'ID de la máquina' })
  @IsString()
  machine: string;

  @ApiProperty({ example: '2025-07-01', description: 'Fecha de inicio del alquiler' })
  @IsDateString()
  startDate: string;

  @ApiProperty({ example: '2025-07-15', description: 'Fecha de fin del alquiler' })
  @IsDateString()
  endDate: string;
}

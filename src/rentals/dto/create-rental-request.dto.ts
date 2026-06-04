import { IsString, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRentalRequestDto {
  @ApiProperty({ example: 'uuid-de-la-maquina', description: 'ID de la máquina' })
  @IsString()
  machine: string;

  @ApiProperty({ example: '2025-07-01' })
  @IsDateString()
  startDate: string;

  @ApiProperty({ example: '2025-07-15' })
  @IsDateString()
  endDate: string;
}

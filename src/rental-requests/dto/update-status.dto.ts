import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { RentalStatus } from '../entities/rental-request.entity';

export class UpdateStatusDto {
  @ApiProperty({ enum: RentalStatus, example: RentalStatus.APPROVED })
  @IsEnum(RentalStatus)
  status: RentalStatus;
}

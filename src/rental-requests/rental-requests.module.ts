import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RentalRequestsController } from './rental-requests.controller';
import { RentalRequestsService } from './rental-requests.service';
import { RentalRequest } from './entities/rental-request.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RentalRequest])],
  controllers: [RentalRequestsController],
  providers: [RentalRequestsService],
})
export class RentalRequestsModule {}

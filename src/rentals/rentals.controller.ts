import {
  Controller, Get, Post, Patch,
  Body, Param, Req, UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { RentalsService } from './rentals.service';
import { CreateRentalRequestDto } from './dto/create-rental-request.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/user.entity';

@ApiTags('Rentals')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('rentals')
export class RentalsController {
  constructor(private readonly rentalsService: RentalsService) {}

  @ApiOperation({ summary: 'Solicitar alquiler de una máquina' })
  @Post()
  create(@Body() dto: CreateRentalRequestDto, @Req() req) {
    return this.rentalsService.create(dto, req.user);
  }

  @ApiOperation({ summary: 'Ver mis solicitudes' })
  @Get('my')
  findMy(@Req() req) {
    return this.rentalsService.findByUser(req.user.id);
  }

  @ApiOperation({ summary: 'Ver todas las solicitudes (solo admin)' })
  @Get()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  findAll() {
    return this.rentalsService.findAll();
  }

  @ApiOperation({ summary: 'Ver detalle de una solicitud' })
  @ApiParam({ name: 'id' })
  @Get(':id')
  findOne(@Param('id') id: string, @Req() req) {
    return this.rentalsService.findOne(id, req.user);
  }

  @ApiOperation({ summary: 'Aprobar o rechazar solicitud (solo admin)' })
  @ApiParam({ name: 'id' })
  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  updateStatus(@Param('id') id: string, @Body() dto: UpdateStatusDto) {
    return this.rentalsService.updateStatus(id, dto.status);
  }
}

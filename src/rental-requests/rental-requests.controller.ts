import {
  Controller, Get, Post, Patch,
  Body, Param, Req, UseGuards,
} from '@nestjs/common';
import {
  ApiTags, ApiOperation, ApiBearerAuth, ApiParam,
} from '@nestjs/swagger';
import { RentalRequestsService } from './rental-requests.service';
import { CreateRentalRequestDto } from './dto/create-rental-request.dto';
import { UpdateStatusDto } from './dto/update-status.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Rental Requests')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('rental-requests')
export class RentalRequestsController {
  constructor(private readonly rentalRequestsService: RentalRequestsService) {}

  @ApiOperation({ summary: 'Solicitar alquiler de una máquina' })
  @Post()
  create(@Body() dto: CreateRentalRequestDto, @Req() req) {
    return this.rentalRequestsService.create(dto, req.user);
  }

  @ApiOperation({ summary: 'Ver mis solicitudes' })
  @Get('my')
  findMy(@Req() req) {
    return this.rentalRequestsService.findByUser(req.user.id);
  }

  @ApiOperation({ summary: 'Ver todas las solicitudes (solo admin)' })
  @Get()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  findAll() {
    return this.rentalRequestsService.findAll();
  }

  @ApiOperation({ summary: 'Ver detalle de una solicitud' })
  @ApiParam({ name: 'id' })
  @Get(':id')
  findOne(@Param('id') id: string, @Req() req) {
    return this.rentalRequestsService.findOne(id, req.user);
  }

  @ApiOperation({ summary: 'Aprobar o rechazar solicitud (solo admin)' })
  @ApiParam({ name: 'id' })
  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  updateStatus(@Param('id') id: string, @Body() dto: UpdateStatusDto) {
    return this.rentalRequestsService.updateStatus(id, dto.status);
  }
}

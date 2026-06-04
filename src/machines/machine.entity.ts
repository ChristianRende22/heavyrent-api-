import {
  Entity, PrimaryGeneratedColumn, Column,
  ManyToOne, JoinColumn,
  CreateDateColumn, UpdateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

export enum MachineStatus {
  DISPONIBLE = 'disponible',
  NO_DISPONIBLE = 'no_disponible',
  EN_TALLER = 'en_taller',
}

@Entity('machines')
export class Machine {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('text')
  description: string;

  @Column({ default: true })
  available: boolean;

  @Column({
    type: 'enum',
    enum: MachineStatus,
    default: MachineStatus.DISPONIBLE,
  })
  status: MachineStatus;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  price: number;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'createdById' })
  createdBy: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

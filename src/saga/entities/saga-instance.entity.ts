import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { SagaStep } from './saga-step.entity';

@Entity('saga_instances')
export class SagaInstance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'order_id' })
  orderId: string;

  @Column()
  sagaType: string;

  @Column()
  status: string; // e.g., STARTED, COMPLETED, COMPENSATING, ABORTED

  @OneToMany(() => SagaStep, (step) => step.sagaInstance, { cascade: true })
  steps: SagaStep[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}

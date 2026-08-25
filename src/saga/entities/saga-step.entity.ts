import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { SagaInstance } from './saga-instance.entity';

@Entity('saga_steps')
export class SagaStep {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => SagaInstance, (saga) => saga.steps, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'saga_instance_id' })
  sagaInstance: SagaInstance;

  @Column({ name: 'saga_instance_id' })
  sagaInstanceId: string;

  @Column({ name: 'step_name' })
  stepName: string;

  @Column({ name: 'step_order' })
  stepOrder: number;

  @Column({ default: 'PENDING' })
  status: string; // PENDING, SUCCESS, FAILED, COMPENSATED

  @Column({ type: 'jsonb', nullable: true })
  payload: Record<string, any>;

  @Column({ name: 'error_message', nullable: true })
  errorMessage: string;

  @CreateDateColumn({ name: 'executed_at' })
  executedAt: Date;
}

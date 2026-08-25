import { Injectable, Inject, Logger } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

export interface OrderCreatedPayload {
  orderId: string;
  totalAmount: number;
}

export interface PaymentPayload {
  orderId: string;
}

@Injectable()
export class SagaService {
  private readonly logger = new Logger(SagaService.name);

  constructor(@Inject('KAFKA_SERVICE') private kafkaClient: ClientKafka) {}

  handleOrderCreated(payload: OrderCreatedPayload) {
    this.logger.log(
      `Received OrderCreatedEvent for order ${payload.orderId}. Sending ChargePaymentCommand...`,
    );
    return this.kafkaClient.emit('payment.charge.command', {
      orderId: payload.orderId,
      amount: payload.totalAmount,
    });
  }

  handlePaymentCharged(payload: PaymentPayload) {
    this.logger.log(
      `Received PaymentChargedEvent for order ${payload.orderId}. Updating status to CONFIRMED...`,
    );
    return this.kafkaClient.emit('order.status.update', {
      orderId: payload.orderId,
      status: 'CONFIRMED',
    });
  }

  handlePaymentFailed(payload: PaymentPayload) {
    this.logger.log(
      `Received PaymentFailedEvent for order ${payload.orderId}. Sending CancelOrderCommand (Rollback)...`,
    );
    return this.kafkaClient.emit('order.cancel.command', {
      orderId: payload.orderId,
      reason: 'Payment Failed',
    });
  }
}

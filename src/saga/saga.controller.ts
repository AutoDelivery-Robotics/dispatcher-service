import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import {
  SagaService,
  type OrderCreatedPayload,
  type PaymentPayload,
} from './saga.service';

@Controller('saga')
export class SagaController {
  constructor(private readonly sagaService: SagaService) {}

  @EventPattern('order.created')
  handleOrderCreated(@Payload() message: OrderCreatedPayload) {
    return this.sagaService.handleOrderCreated(message);
  }

  @EventPattern('payment.charged')
  handlePaymentCharged(@Payload() message: PaymentPayload) {
    return this.sagaService.handlePaymentCharged(message);
  }

  @EventPattern('payment.failed')
  handlePaymentFailed(@Payload() message: PaymentPayload) {
    return this.sagaService.handlePaymentFailed(message);
  }
}

import { Inject, Injectable } from '@nestjs/common';
import { NOTIFICATION_PROVIDER } from '../notifications/notification.interface';
import type { INotificationService } from '../notifications/notification.interface';
@Injectable()
export class OrdersService {
  constructor(
    // We explicitly use @Inject() because NOTIFICATION_PROVIDER is a string token, not a class type
    @Inject(NOTIFICATION_PROVIDER)
    private readonly notificationService: INotificationService,
  ) {}

  createOrder(item: string, price: number) {
    const totalWithTax = price * 1.1; // Core business logic calculations
    
    console.log(`[Orders Service] Creating order inside the decoupled business layer...`);

    // Execute delivery through the abstract interface contract
    this.notificationService.sendNotification(
      `Your order for "${item}" has been processed. Total: $${totalWithTax.toFixed(2)}`
    );

    return {
      success: true,
      order: {
        item,
        finalPrice: totalWithTax,
        processedAt: new Date().toISOString(),
      },
    };
  }
}
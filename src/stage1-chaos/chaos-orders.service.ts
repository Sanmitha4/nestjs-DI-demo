import { Injectable } from '@nestjs/common';
// 🚨 CHAOS: Hardcoded, tightly-coupled import path
import { ChaosNotificationService } from './chaos-notification.service';

@Injectable()
export class ChaosOrdersService {
  // 🚨 CHAOS: Direct contract type binding
  private notificationService: ChaosNotificationService;

  constructor() {
    // 🚨 MAXIMUM CHAOS: Manual instantiation!
    // This service is now directly responsible for creating its dependency.
    // If ChaosNotificationService's constructor parameters change, this file breaks.
    this.notificationService = new ChaosNotificationService();
  }

  createOrder(item: string, price: number) {
    const totalWithTax = price * 1.1;
    
    // Business process...
    console.log(`[Chaos Orders] Processing order for ${item}...`);

    // 🚨 CHAOS: Tightly coupled method execution. 
    // If the notification service changes "sendEmail" to "sendAlert", you must rewrite this line.
    this.notificationService.sendEmail(`Order for ${item} completed. Total: $${totalWithTax.toFixed(2)}`);

    return {
      success: true,
      order: { item, finalPrice: totalWithTax },
    };
  }
}
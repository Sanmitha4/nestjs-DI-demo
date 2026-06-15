import { Module } from '@nestjs/common';
import { NOTIFICATION_PROVIDER } from './notification.interface';
import { EmailNotificationService } from './email-notification.service';
import { SmsNotificationService } from './sms-notification.service';

@Module({
  providers: [
    // Register both services so NestJS knows how to instantiate them
    EmailNotificationService,
    SmsNotificationService,
    {
      provide: NOTIFICATION_PROVIDER,
      // Inject both concrete instances into the factory function
      inject: [EmailNotificationService, SmsNotificationService],
      useFactory: (
        emailService: EmailNotificationService,
        smsService: SmsNotificationService
      ) => {
        // Read the switch flag from the environment configuration (.env)
        const mode = process.env.NOTIFICATION_TYPE || 'EMAIL';

        console.log(`[System Initialization] Routing DI token to: ${mode} Service`);
        
        // Dynamically return the appropriate instantiated class object
        return mode === 'SMS' ? smsService : emailService;
      },
    },
  ],
  // Export the token so the OrdersModule can access it
  exports: [NOTIFICATION_PROVIDER],
})
export class NotificationsModule {}
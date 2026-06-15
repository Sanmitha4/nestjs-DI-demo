import { Injectable } from '@nestjs/common';
import { INotificationService } from './notification.interface';

@Injectable()
export class EmailNotificationService implements INotificationService {
  sendNotification(message: string): void {
    // In a production app, this would interface with Nodemailer, SendGrid, Amazon SES, etc.
    console.log(`\n📧 [Email Sent] SMTP Relay Dispatch:`);
    console.log(`   Message Content: "${message}"`);
    console.log(`   Timestamp: ${new Date().toISOString()}\n`);
  }
}
import { Injectable } from '@nestjs/common';
import { INotificationService } from './notification.interface';

@Injectable()
export class SmsNotificationService implements INotificationService {
  sendNotification(message: string): void {
    // In a production app, this would interface with an SMS Gateway like Twilio, Vonage, or Infobip
    console.log(`\n📱 [SMS Sent] Telephony Gateway Broadcast:`);
    console.log(`   SMS Text: "${message}"`);
    console.log(`   Network Status: DELIVERED (200 OK)\n`);
  }
}
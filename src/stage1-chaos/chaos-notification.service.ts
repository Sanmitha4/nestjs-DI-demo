export class ChaosNotificationService {
  sendEmail(message: string): void {
    // Imagine this connects directly to an SMTP server or external Email API
    console.log(`[Chaos Email] Sending real-world email with message: "${message}"`);
  }
}
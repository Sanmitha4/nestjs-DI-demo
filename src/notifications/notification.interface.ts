/**
 * 🪙 The DI Runtime Token
 * * Because TypeScript interfaces are purely developmental constructs and are 
 * stripped out (erased) during compilation to JavaScript, NestJS cannot use 
 * the interface type as a runtime token. 
 * * We define a unique string constant to act as the permanent identification token 
 * inside the NestJS IoC Container registry.
 */
export const NOTIFICATION_PROVIDER = 'NOTIFICATION_PROVIDER';

/**
 * 📜 The Architectural Contract
 * * Any service that wishes to act as a notification system in our application 
 * MUST implement this interface. This ensures that regardless of the underlying 
 * platform (Email, SMS, PagerDuty, Slack), the method signature remains identical.
 */
export abstract class INotificationService {
  /**
   * Dispatches a notification message to the end user.
   * @param message The text content to be sent.
   */
   abstract sendNotification(message: string): void;
}
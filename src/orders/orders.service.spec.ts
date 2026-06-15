import { Test, TestingModule } from '@nestjs/testing';
import { OrdersService } from './orders.service';
import { NOTIFICATION_PROVIDER, INotificationService } from '../notifications/notification.interface';

describe('OrdersService (DI Isolation Test)', () => {
  let service: OrdersService;
  let mockNotificationService: jest.Mocked<INotificationService>;

  beforeEach(async () => {
    // 1. Create a lightweight mock/fake object matching the contract
    mockNotificationService = {
      sendNotification: jest.fn(),
    };

    // 2. Build a dummy testing module, overriding the real provider with our mock token
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        {
          provide: NOTIFICATION_PROVIDER,
          useValue: mockNotificationService, // Injected seamlessly!
        },
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
  });

  it('should calculate 10% tax and call the notification provider', () => {
    // Act
    const result = service.createOrder('Mechanical Keyboard', 150);

    // Assert business math logic
    expect(result.success).toBe(true);
    expect(result.order.finalPrice).toBe(165); // 150 * 1.1

    // Assert that DI successfully intercepted the call without hitting real infrastructure
    expect(mockNotificationService.sendNotification).toHaveBeenCalledWith(
      'Your order for "Mechanical Keyboard" has been processed. Total: $165.00'
    );
  });
});
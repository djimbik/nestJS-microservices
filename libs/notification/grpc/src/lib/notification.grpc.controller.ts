import { Controller } from '@nestjs/common'
import { GrpcMethod } from '@nestjs/microservices'
import { NotificationService } from '@notification/application'
import type {
  INotificationService,
  GetNotificationsRequest,
  GetNotificationsResponse,
} from '@notification/proto'

@Controller()
export class NotificationGrpcController implements INotificationService {
  constructor(
    private readonly notificationService: NotificationService
  ) {}

  @GrpcMethod('NotificationService', 'GetNotifications')
  async GetNotifications(
    request: GetNotificationsRequest,
  ): Promise<GetNotificationsResponse> {
    const notifications = await this.notificationService.findAllByUserId(request.userId)

    return {
      notifications: notifications.map((n) => ({
        userId: n.userId,
        message: n.message,
        createdAt: n.createdAt.toISOString(),
        read: n.read,
      })),
    }
  }
}

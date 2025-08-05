import {Controller, Logger} from '@nestjs/common'
import {Ctx, EventPattern, KafkaContext, Payload} from '@nestjs/microservices'
import {NotificationService} from '@notification/application'
import {NotificationsGateway} from '@notification/ws'
import {USER_UPDATED_TOPIC} from './kafka.constants'
import {KafkaIdempotencyService} from '@kafka/idempotency'

@Controller()
export class NotificationKafkaController {
  private readonly logger = new Logger(NotificationKafkaController.name)

  constructor(
    private readonly notificationService: NotificationService,
    private readonly gateway: NotificationsGateway,
    private readonly idempotency: KafkaIdempotencyService,
  ) {
    this.logger.log('✅ Kafka controller initialized')
  }

  @EventPattern(USER_UPDATED_TOPIC)
  async handleUserUpdated(
    @Payload() payload: { id: string; name: string },
    @Ctx() context: KafkaContext
  ) {
    const message = context.getMessage();
    const messageId = message.headers?.['messageId']?.toString();

    if (!messageId) {
      this.logger.warn('⚠️ messageId отсутствует, обработка возможна с дубликатами');
    } else {
      const isDup = await this.idempotency.isDuplicate(messageId);
      if (isDup) {
        this.logger.warn(`🔁 Дубликат сообщения: messageId=${messageId}`);
        return;
      }
      await this.idempotency.markAsConsumed(messageId);
    }

    this.logger.log(`📨 Получено сообщение: ${JSON.stringify(payload)}`)
    const userId = payload.id
    const newName = payload.name

    console.log(`📨 Получено Kafka сообщение: ${JSON.stringify(payload)}`)

    const text = `Ваше имя было обновлено на "${newName}"`

    await this.notificationService.create(userId, text)
    this.gateway.sendToUser(userId, text)
    this.logger.log('✅ Уведомление отправлено и сохранено')
  }
}

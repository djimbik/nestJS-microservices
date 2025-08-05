import { Inject, Injectable } from '@nestjs/common'
import { ClientKafka } from '@nestjs/microservices'
import { KAFKA_CLIENT, USER_UPDATED_TOPIC } from './kafka.constants'
import { v7 as uuidv7 } from 'uuid';

@Injectable()
export class UserKafkaProducerService {
  constructor(
    @Inject(KAFKA_CLIENT)
    private readonly kafkaClient: ClientKafka,
  ) {}

  async onModuleInit() {
    await this.kafkaClient.connect()
  }

  emitUserUpdated(userId: string, name: string) {
    try {
      console.log(`📤 Kafka emit -> TOPIC user.updated`)
      this.kafkaClient.emit(USER_UPDATED_TOPIC, {
        key : userId,
        value: { id: userId, name },
        headers: {
          messageId: uuidv7()
        }
    })
      console.log('✅ Kafka emit успешен')
    } catch (e) {
      console.error('❌ Kafka emit ошибка:', e)
    }
  }
}

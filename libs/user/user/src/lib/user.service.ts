import {Injectable, NotFoundException} from '@nestjs/common';
import {KyselyService} from "@user/database";
import {UserKafkaProducerService} from "@user/kafka-producer";

@Injectable()
export class UserService {
  constructor(
    private readonly db: KyselyService,
    private readonly kafka: UserKafkaProducerService,
  ) {
  }

  async getProfile(userId: string) {
    const user = await this.db
      .selectFrom('users')
      .selectAll()
      .where('id', '=', userId)
      .executeTakeFirst()

    if (!user) {
      return undefined
    }

    return user
  }

  async updateName(userId: string, name: string) {
    const result = await this.db
      .updateTable('users')
      .set({ name })
      .where('id', '=', userId)
      .executeTakeFirst()

    if (result.numUpdatedRows < 1) {
      throw new NotFoundException('User not found')
    }

    console.log(`📤 Отправка Kafka события user.updated: ${userId}, name: ${name}`)
    // Отправляем Kafka событие
    this.kafka.emitUserUpdated(userId, name)

    return { success: true }
  }
}

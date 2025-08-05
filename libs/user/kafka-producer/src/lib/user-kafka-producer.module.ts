import { Module } from '@nestjs/common'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { KAFKA_CLIENT } from './kafka.constants'
import { UserKafkaProducerService } from './user-kafka-producer.service'

@Module({
  imports: [
    ClientsModule.register([
      {
        name: KAFKA_CLIENT,
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'user-service',
            brokers: [process.env.KAFKA_BROKER ?? 'localhost:9092'],
          },
        },
      },
    ]),
  ],
  providers: [UserKafkaProducerService],
  exports: [UserKafkaProducerService],
})
export class UserKafkaProducerModule {}

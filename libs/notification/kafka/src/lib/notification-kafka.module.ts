import {Module} from '@nestjs/common';
import { NotificationApplicationModule } from '@notification/application'
import {WsModule} from "@notification/ws";
import {NotificationKafkaController} from "./notification-kafka.controller";
import {KafkaIdempotencyModule} from "@kafka/idempotency";

@Module({
  imports: [
    NotificationApplicationModule,
    WsModule,
    KafkaIdempotencyModule
  ],
  controllers: [NotificationKafkaController],
  providers: [],
  exports: [],
})
export class NotificationKafkaModule {}

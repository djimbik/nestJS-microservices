import {Module} from '@nestjs/common';
import {MongooseModule} from '@nestjs/mongoose';
import {KafkaMessage, KafkaMessageSchema} from "./kafka-message.schema";
import {KafkaIdempotencyService} from "./kafka-idempotency.service";


@Module({
  imports: [
    MongooseModule.forFeature([
      {name: KafkaMessage.name, schema: KafkaMessageSchema}
    ]),
  ],
  providers: [KafkaIdempotencyService],
  exports: [KafkaIdempotencyService],
})
export class KafkaIdempotencyModule {
}

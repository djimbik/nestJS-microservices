import { Module } from '@nestjs/common';
import {WsModule} from "@notification/ws";
import {NotificationKafkaModule} from "@notification/kafka";
import {NotificationTabaseModule} from "@notification/database";
import {NotificationApplicationModule} from "@notification/application";
import {ConfigModule} from "@nestjs/config";
import {MongooseModule} from "@nestjs/mongoose";
import {KafkaIdempotencyModule} from "@kafka/idempotency";
import {GrpcNotificationModule} from "@notification/grpc";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRoot(process.env.MONGODB_URI!),
    WsModule,
    NotificationKafkaModule,
    NotificationTabaseModule,
    NotificationApplicationModule,
    KafkaIdempotencyModule,
    GrpcNotificationModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

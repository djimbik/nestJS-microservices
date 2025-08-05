import { Module } from '@nestjs/common';
import {MongooseModule} from "@nestjs/mongoose";
import {Notification, NotificationSchema} from "./notification.schema";

@Module({
  imports: [
    MongooseModule.forFeature([
      {name: Notification.name, schema: NotificationSchema},
    ])
  ],
  controllers: [],
  providers: [],
  exports: [MongooseModule],
})
export class NotificationTabaseModule {}

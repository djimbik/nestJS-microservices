import {Module} from '@nestjs/common';
import {MongooseModule} from "@nestjs/mongoose";
import {Notification, NotificationSchema} from '@notification/database'
import {NotificationService} from "./notification.service";


@Module({
  imports: [
    MongooseModule.forFeature([
      {name: Notification.name, schema: NotificationSchema},
    ]),
  ],
  controllers: [],
  providers: [NotificationService],
  exports: [NotificationService],
})
export class NotificationApplicationModule {
}

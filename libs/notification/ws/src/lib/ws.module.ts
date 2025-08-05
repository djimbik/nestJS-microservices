import { Module } from '@nestjs/common';
import {NotificationsGateway} from "./notifications.gateway";

@Module({
  controllers: [],
  providers: [NotificationsGateway],
  exports: [NotificationsGateway],
})
export class WsModule {}

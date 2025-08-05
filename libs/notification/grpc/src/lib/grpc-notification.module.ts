import { Module } from '@nestjs/common';
import {NotificationGrpcController} from "./notification.grpc.controller";
import { NotificationApplicationModule } from '@notification/application'


@Module({
  imports: [NotificationApplicationModule],
  controllers: [NotificationGrpcController],
  providers: [],
  exports: [],
})
export class GrpcNotificationModule {}

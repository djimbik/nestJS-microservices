import { Module } from '@nestjs/common';
import {UserController} from "./user.controller";
import {UserService} from "./user.service";
import {AuthModule} from "@user/auth";
import {DatabaseModule} from "@user/database";
import { UserKafkaProducerModule } from '@user/kafka-producer';

@Module({
  imports: [
    AuthModule,
    DatabaseModule,
    UserKafkaProducerModule
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [],
})
export class UserModule {}

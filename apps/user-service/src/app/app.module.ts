import {Module} from '@nestjs/common';
import {ConfigModule} from '@nestjs/config';
import {DatabaseModule} from '@user/database';
import {AuthModule} from '@user/auth';
import {UserModule} from '@user/user';
import {UserKafkaProducerModule} from "@user/kafka-producer";


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    DatabaseModule,
    AuthModule,
    UserModule,
    UserKafkaProducerModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {
}

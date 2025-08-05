import {Module} from '@nestjs/common'
import {JwtModule} from '@nestjs/jwt'
import {ConfigModule, ConfigService} from '@nestjs/config'
import {RedisTokenStorageService} from './redis/redis-token-storage.service'
import {JwtTokenService} from './jwt/jwt-token.service'
import {AuthService} from "./auth.service";
import {DatabaseModule} from "@user/database";
import {AuthController} from "./auth.controller";
import {JwtAuthGuard} from "./jwt/jwt-auth.guard";

@Module({
  imports: [
    ConfigModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (config: ConfigService) => ({
        secret: config.get<string>('JWT_ACCESS_SECRET'),
        signOptions: {
          expiresIn: config.get<string>('JWT_ACCESS_EXPIRES_IN'),
        },
      }),
      inject: [ConfigService],
    }),
    DatabaseModule
  ],
  providers: [RedisTokenStorageService, JwtTokenService, AuthService, JwtAuthGuard],
  exports: [RedisTokenStorageService, JwtTokenService, JwtAuthGuard],
  controllers: [AuthController]
})
export class AuthModule {
}

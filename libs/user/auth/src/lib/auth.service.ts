import {Injectable, UnauthorizedException} from '@nestjs/common'
import {RegisterDto} from './dto/register.dto'
import {compare, hash} from 'bcrypt'
import {RedisTokenStorageService} from './redis/redis-token-storage.service'
import {JwtTokenService} from './jwt/jwt-token.service'
import {randomUUID} from 'crypto'
import {KyselyService} from '@user/database';
import {LoginDto} from "./dto/login.dto";

@Injectable()
export class AuthService {
  constructor(
    private readonly db: KyselyService,
    private readonly redis: RedisTokenStorageService,
    private readonly jwt: JwtTokenService,
  ) {
  }

  async register(dto: RegisterDto, deviceId: string) {
    const hashed = await hash(dto.password, 10)

    const id = randomUUID()
    await this.db
      .insertInto('users') //question
      .values({
        id,
        email: dto.email,
        name: dto.name,
        password_hash: hashed,
        created_at: new Date(),
      })
      .execute()

    const payload = {sub: id, email: dto.email}

    const accessToken = await this.jwt.generateAccessToken(payload)
    const refreshToken = await this.jwt.generateRefreshToken(payload)

    const ttlSeconds = 60 * 60 * 24 * 7 // 7 дней
    await this.redis.storeToken(id, deviceId, refreshToken, ttlSeconds)

    return {accessToken, refreshToken, payload}
  }

  async login(dto: LoginDto, deviceId: string) {
    const user = await this.db
      .selectFrom('users')
      .selectAll()
      .where('email', '=', dto.email)
      .executeTakeFirst()

    if (!user) {
      throw new UnauthorizedException('Invalid email or password')
    }

    const isMatch = await compare(dto.password, user.password_hash)
    if (!isMatch) {
      throw new UnauthorizedException('Invalid email or password')
    }

    const payload = {sub: user.id, email: user.email}

    const accessToken = await this.jwt.generateAccessToken(payload)
    const refreshToken = await this.jwt.generateRefreshToken(payload)

    const ttlSeconds = 60 * 60 * 24 * 7
    await this.redis.storeToken(user.id, deviceId, refreshToken, ttlSeconds)

    return {accessToken, refreshToken}
  }

  async refreshTokens(refreshToken: string, deviceId: string) {
    const payload = this.jwt.verifyRefreshToken(refreshToken)

    const stored = await this.redis.getToken(payload.sub, deviceId)
    if (stored !== refreshToken) {
      throw new UnauthorizedException('Token mismatch')
    }

    const accessToken = await this.jwt.generateAccessToken(payload)
    const newRefreshToken = await this.jwt.generateRefreshToken(payload)

    await this.redis.storeToken(payload.sub, deviceId, newRefreshToken, 60 * 60 * 24 * 7)

    return {
      accessToken,
      refreshToken: newRefreshToken,
    }
  }

  async logout(refreshToken: string, deviceId: string) {
    const payload = this.jwt.verifyRefreshToken(refreshToken)
    await this.redis.deleteToken(payload.sub, deviceId)
  }
}

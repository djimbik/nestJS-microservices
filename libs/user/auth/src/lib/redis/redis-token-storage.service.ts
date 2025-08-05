import { Injectable, OnModuleDestroy } from '@nestjs/common'
import Redis from 'ioredis'

@Injectable()
export class RedisTokenStorageService implements OnModuleDestroy {
  private readonly redis: Redis

  constructor() {
    this.redis = new Redis({
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT),
    })
  }

  async storeToken(userId: string, deviceId: string, token: string, ttlSeconds: number) {
    await this.redis.set(this.getKey(userId, deviceId), token, 'EX', ttlSeconds)
  }

  async getToken(userId: string, deviceId: string): Promise<string | null> {
    return this.redis.get(this.getKey(userId, deviceId))
  }

  async deleteToken(userId: string, deviceId: string): Promise<number> {
    return this.redis.del(this.getKey(userId, deviceId))
  }

  private getKey(userId: string, deviceId: string): string {
    return `user:${userId}:device:${deviceId}`
  }

  async onModuleDestroy() {
    await this.redis.quit()
  }
}

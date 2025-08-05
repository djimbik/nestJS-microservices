import {Injectable, UnauthorizedException} from '@nestjs/common'
import {JwtService} from '@nestjs/jwt'
import {ConfigService} from '@nestjs/config'

@Injectable()
export class JwtTokenService {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {
  }

  async generateAccessToken(payload: object): Promise<string> {
    return this.jwt.signAsync(payload, {
      secret: this.config.get('JWT_ACCESS_SECRET'),
      expiresIn: this.config.get('JWT_ACCESS_EXPIRES_IN'),
    })
  }

  async generateRefreshToken(payload: object): Promise<string> {
    return this.jwt.signAsync(payload, {
      secret: this.config.get('JWT_REFRESH_SECRET'),
      expiresIn: this.config.get('JWT_REFRESH_EXPIRES_IN'),
    })
  }

  async verifyAccessToken(token: string): Promise<any> {
    return this.jwt.verifyAsync(token, {
      secret: this.config.get('JWT_ACCESS_SECRET'),
    })
  }

  verifyRefreshToken(token: string): { sub: string } {
    try {
      return this.jwt.verify(token, {
        secret: this.config.get('JWT_REFRESH_SECRET')
      }) as { sub: string }
    } catch (err) {
      throw new UnauthorizedException('Invalid refresh token')
    }
  }
}

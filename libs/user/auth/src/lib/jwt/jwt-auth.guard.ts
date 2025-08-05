import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtTokenService } from './jwt-token.service'
import {RequestWithUser} from "../types/request-with-user";
import {JWTPayload} from "./jwt-payload.type";

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwt: JwtTokenService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<RequestWithUser>()
    const token = req.cookies['access_token']

    if (!token) throw new UnauthorizedException('No access token')

    try {
      const payload: JWTPayload = await this.jwt.verifyAccessToken(token)
      req.user = payload
      return true
    } catch (e) {
      throw new UnauthorizedException('Invalid token')
    }
  }
}

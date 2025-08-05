import { createParamDecorator, ExecutionContext } from '@nestjs/common'
import { JWTPayload } from '../jwt/jwt-payload.type'
import {RequestWithUser} from "../types/request-with-user";

export const User = createParamDecorator(
  (data: keyof JWTPayload | undefined, ctx: ExecutionContext): JWTPayload | JWTPayload[keyof JWTPayload] => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>()
    const user = request.user as JWTPayload

    return data ? user?.[data] : user
  },
)

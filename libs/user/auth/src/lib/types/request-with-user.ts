import { Request } from 'express'
import { JWTPayload } from '../jwt/jwt-payload.type'

export type RequestWithUser = Request & { user?: JWTPayload }

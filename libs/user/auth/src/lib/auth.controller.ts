import {Body, Controller, Post, Req, Res} from '@nestjs/common'
import {RegisterDto} from './dto/register.dto'
import {AuthService} from './auth.service'
import type {Response, Request} from 'express'
import {LoginDto} from "./dto/login.dto";

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {
  }

  @Post('register')
  async register(
    @Body() dto: RegisterDto,
    @Req() req: Request,
    @Res({passthrough: true}) res: Response,
  ) {
    const deviceId = req.headers['x-device-id']?.toString() ?? 'default'

    const {accessToken, refreshToken, payload} = await this.authService.register(dto, deviceId)

    res.cookie('access_token', accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false, // ставим true на https
      maxAge: 1000 * 60 * 15, // 15 мин
    })

    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 дней
    })

    return {success: true, id: payload.sub}
  }

  @Post('login')
  async login(
    @Body() dto: LoginDto,
    @Req() req: Request,
    @Res({passthrough: true}) res: Response,
  ) {
    const deviceId = req.headers['x-device-id']?.toString() ?? 'default'
    const {accessToken, refreshToken} = await this.authService.login(dto, deviceId)
    res.cookie('access_token', accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 1000 * 60 * 15,
    })

    res.cookie('refresh_token', refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    })

    return {success: true, token: accessToken}
  }

  @Post('refresh')
  async refresh(
    @Req() req: Request,
    @Res({passthrough: true}) res: Response,
  ) {
    const deviceId = req.headers['x-device-id']?.toString() ?? 'default'
    const refreshToken = req.cookies['refresh_token']

    const {accessToken, refreshToken: newRefreshToken} = await this.authService.refreshTokens(
      refreshToken,
      deviceId,
    )

    res.cookie('access_token', accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 1000 * 60 * 15,
    })

    res.cookie('refresh_token', newRefreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    })

    return {success: true}
  }

  @Post('logout')
  async logout(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const deviceId = req.headers['x-device-id']?.toString() ?? 'default'
    const refreshToken = req.cookies['refresh_token']

    await this.authService.logout(refreshToken, deviceId)

    res.clearCookie('access_token')
    res.clearCookie('refresh_token')

    return { success: true }
  }
}

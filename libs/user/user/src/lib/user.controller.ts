import { Controller, Get, Patch, Body, UseGuards } from '@nestjs/common';
import {UserService} from "./user.service";
import {UpdateNameDto} from "./dto/update-name.dto";
import {JwtAuthGuard, User} from "@user/auth";
import type {JWTPayload} from "@user/auth";


@Controller('user')
@UseGuards(JwtAuthGuard)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  getMe(@User() user: JWTPayload) {
    return this.userService.getProfile(user.sub);
  }

  @Patch('update-name')
  updateName(@User() user: JWTPayload, @Body() dto: UpdateNameDto) {
    return this.userService.updateName(user.sub, dto.name);
  }
}

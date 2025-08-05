import { Test } from '@nestjs/testing'
import { AuthService } from '../auth.service'
import { JwtTokenService } from '../jwt/jwt-token.service'
import { RedisTokenStorageService } from '../redis/redis-token-storage.service'
import { KyselyService } from '@user/database'
import {UnauthorizedException} from '@nestjs/common'
import { RegisterDto } from '../dto/register.dto'
import { LoginDto } from '../dto/login.dto'
import { createInsertMock, createSelectUserMock } from './mockFactories'

jest.mock('bcrypt', () => ({
  hash: jest.fn(() => 'hashed_password'),
  compare: jest.fn((a, b) => a === b),
}))

describe('AuthService', () => {
  let service: AuthService
  let dbMock: jest.Mocked<KyselyService>
  let jwtMock: jest.Mocked<JwtTokenService>
  let redisMock: jest.Mocked<RedisTokenStorageService>

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: KyselyService,
          useValue: {
            insertInto: jest.fn(),
            selectFrom: jest.fn(),
          },
        },
        {
          provide: JwtTokenService,
          useValue: {
            generateAccessToken: jest.fn().mockResolvedValue('access_token'),
            generateRefreshToken: jest.fn().mockResolvedValue('refresh_token'),
          },
        },
        {
          provide: RedisTokenStorageService,
          useValue: {
            storeToken: jest.fn(),
          },
        },
      ],
    }).compile()

    service = moduleRef.get(AuthService)
    dbMock = moduleRef.get(KyselyService)
    jwtMock = moduleRef.get(JwtTokenService)
    redisMock = moduleRef.get(RedisTokenStorageService)
  })

  it('should register user and return tokens', async () => {
    const dto: RegisterDto = {
      email: 'test@example.com',
      password: 'securepassword',
      name: 'Tester',
    }

    dbMock.insertInto.mockReturnValue(createInsertMock() as any)

    const result = await service.register(dto, 'device123')

    expect(result).toEqual({
      accessToken: 'access_token',
      refreshToken: 'refresh_token',
    })
    expect(redisMock.storeToken).toHaveBeenCalledWith(
      expect.any(String),
      'device123',
      'refresh_token',
      60 * 60 * 24 * 7,
    )
  })

  it('should login successfully', async () => {
    const dto: LoginDto = {
      email: 'test@example.com',
      password: 'securepassword',
    }

    dbMock.selectFrom.mockReturnValue(
      createSelectUserMock({
        id: 'user-id',
        email: dto.email,
        password_hash: dto.password,
      }) as any,
    )

    const result = await service.login(dto, 'device123')

    expect(result).toEqual({
      accessToken: 'access_token',
      refreshToken: 'refresh_token',
    })
    expect(redisMock.storeToken).toHaveBeenCalled()
  })

  it('should throw on invalid password', async () => {
    const dto: LoginDto = {
      email: 'test@example.com',
      password: 'wrongpassword',
    }

    dbMock.selectFrom.mockReturnValue(
      createSelectUserMock({
        id: 'user-id',
        email: dto.email,
        password_hash: 'securepassword',
      }) as any,
    )

    await expect(service.login(dto, 'device123')).rejects.toThrow(UnauthorizedException)
  })

  it('should throw if user not found', async () => {
    const dto: LoginDto = {
      email: 'notfound@example.com',
      password: 'any',
    }

    dbMock.selectFrom.mockReturnValue(createSelectUserMock(undefined) as any)

    await expect(service.login(dto, 'device123')).rejects.toThrow(UnauthorizedException)
  })
})

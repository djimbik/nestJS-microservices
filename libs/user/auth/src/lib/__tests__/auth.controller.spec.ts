import {AuthController} from "../auth.controller";
import {AuthService} from "../auth.service";
import {Test} from "@nestjs/testing";
import {RegisterDto} from "../dto/register.dto";
import {Request, Response} from "express";
import {LoginDto} from "../dto/login.dto";
import {CanActivate, ExecutionContext} from "@nestjs/common";
import {JwtAuthGuard} from "../jwt/jwt-auth.guard";

const mockGuard: CanActivate = {
  canActivate: (context: ExecutionContext) => true,
}

describe('AuthController', () => {
  let controller: AuthController;
  let service: AuthService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            register: jest.fn(),
            login: jest.fn(),
            refreshTokens: jest.fn(),
            logout: jest.fn(),
          }
        }
      ]
    })
      .overrideGuard(JwtAuthGuard)
      .useValue(mockGuard)
      .compile();

    controller = moduleRef.get(AuthController);
    service = moduleRef.get(AuthService);
  })

  it('should call AuthService.register and return tokens', async () => {
    const dto: RegisterDto = {
      email: 'test@example.com',
      password: 'securepassword',
      name: 'Test',
    }

    const tokens = {
      accessToken: 'access',
      refreshToken: 'refresh',
    }

    const req = {
      headers: {
        'x-device-id': 'device123',
      },
    } as unknown as Request

    const res = {
      cookie: jest.fn(),
    } as unknown as Response

    (service.register as jest.Mock).mockReturnValue(tokens)

    const result = await controller.register(dto, req, res)

    expect(service.register).toHaveBeenCalledWith(dto, 'device123')
    expect(res.cookie).toHaveBeenCalledWith(
      'access_token',
      tokens.accessToken,
      expect.objectContaining({
        httpOnly: true,
      }),
    )
    expect(res.cookie).toHaveBeenCalledWith(
      'refresh_token',
      tokens.refreshToken,
      expect.any(Object),
    )
    expect(result).toEqual({success: true})
  })

  describe('login', () => {
    it('should call AuthService.login and set cookies', async () => {
      const dto: LoginDto = {
        email: 'user@example.com',
        password: 'mypassword',
      };

      const req = {
        headers: {
          'x-device-id': 'device123',
        },
      } as unknown as Request;

      const res = {
        cookie: jest.fn(),
      } as unknown as Response;

      const tokens = {
        accessToken: 'access_token_login',
        refreshToken: 'refresh_token_login',
      };

      (service.login as jest.Mock).mockResolvedValue(tokens);

      const result = await controller.login(dto, req, res);

      expect(service.login).toHaveBeenCalledWith(dto, 'device123');
      expect(res.cookie).toHaveBeenCalledWith(
        'access_token',
        tokens.accessToken,
        expect.objectContaining({ httpOnly: true }),
      );
      expect(res.cookie).toHaveBeenCalledWith(
        'refresh_token',
        tokens.refreshToken,
        expect.any(Object),
      );
      expect(result).toEqual({ success: true });
    });
  });
});

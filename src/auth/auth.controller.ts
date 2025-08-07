import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateAuthDto } from './dto/create-auth.dto';
import { catchError, successResponse } from 'src/utils/response';
import { LoginDto } from './dto/login-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/register')
  async authRegister(@Body() createAuthDto: CreateAuthDto) {
    try {
      const user = await this.authService.registerService(createAuthDto);
      return successResponse(
        'user registeration successfully.....',
        user,
        HttpStatus.CREATED,
      );
    } catch (error) {
      catchError(error);
    }
  }
  @Post('/login')
  async authLogin(@Body() loginDto: LoginDto) {
    try {
      const user = await this.authService.loginService(loginDto);
      return successResponse(
        'user login successfully.....',
        user,
        HttpStatus.OK,
      );
    } catch (error) {
      catchError(error);
    }
  }

  @Post('forgot-password')
  async forgotPassword(@Body() { email }: { email: string }) {
    try {
      const user = await this.authService.sendPasswordResetEmail(email);
      return successResponse(
        'If an account with that email exists, a password reset link has been sent.',
        user,
        HttpStatus.OK,
      );
    } catch (error) {
      return catchError(error);
    }
  }

  @Post('reset-password')
  async resetPassword(
    @Body() { password, resetToken }: { password: string; resetToken: string },
  ) {
    try {
      const success = await this.authService.resetPassword(
        password,
        resetToken,
      );
      return successResponse(
        'password change successfully....',
        success,
        HttpStatus.OK,
      );
    } catch (error) {
      return catchError(error);
    }
  }

  @Get()
  async findAll() {
    try {
      const users = await this.authService.findAll();
      return successResponse(
        'user fetching successfully...',
        users,
        HttpStatus.OK,
      );
    } catch (error) {
      catchError(error);
    }
  }
}

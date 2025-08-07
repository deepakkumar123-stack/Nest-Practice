import { Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { AuthRepository } from './auth.repository';
import { IUser } from './schema/user.schema';
import { LoginDto } from './dto/login-auth.dto';
import {
  _comparePassword,
  _hashedPassword,
} from './auth-helper/hashed-password';
import { JwtService } from '@nestjs/jwt';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class AuthService {
  constructor(
    private readonly authRepository: AuthRepository,
    private jwtService: JwtService,
    private readonly mailerService: MailerService,
  ) {}

  async registerService(createAuthDto: CreateAuthDto): Promise<IUser> {
    try {
      const existUser = await this.authRepository.findOne(createAuthDto.email);

      if (existUser) {
        throw new Error('user already exist ');
      }
      const hashedPassword = await _hashedPassword(createAuthDto.password);

      return await this.authRepository.create({
        ...createAuthDto,
        password: hashedPassword,
      });
    } catch (error) {
      console.log('error occur in register servcie');
      throw error;
    }
  }
  async loginService(loginDto: LoginDto): Promise<any> {
    console.log(loginDto);
    try {
      const existUser = await this.authRepository.findOne(loginDto.email);

      if (!existUser) {
        throw new Error('user not exist ');
      }
      const isMatch = await _comparePassword(
        loginDto.password,
        existUser.password,
      );
      if (!isMatch) {
        throw new Error('password is invalid');
      }
      const payload = { sub: existUser._id, username: existUser.name };
      const token = await this.jwtService.signAsync(payload);

      return { existUser, token };
    } catch (error) {
      console.log('error occur in  login service', error);
      throw error;
    }
  }
  async sendPasswordResetEmail(email: string): Promise<void> {
    try {
      const user = await this.authRepository.findOne(email);

      if (!user) {
        throw new Error('User not found');
      }

      // Generate a secure, unique token
      const payload = { sub: user._id, username: user.name };
      const token = this.jwtService.sign(payload, {
        expiresIn: '1h',
      });

      // Hash the token for storage
      // Get the expiration date from the JWT payload
      const decodedToken = this.jwtService.decode(token) as { exp: number };
      console.log(decodedToken, 'dec');
      const expirationDate = new Date(decodedToken.exp * 1000);

      // Save the hashed token and expiration to the user document

      user.resetTokenExpires = expirationDate;
      user.resetToken = token;
      await this.authRepository.updateUser(user);

      // Create the reset link
      const resetLink = `http://localhost:3000/reset-password?token=${token}`; // Your frontend URL

      // Send the email
      await this.mailerService.sendMail({
        to: email,
        subject: 'Password Reset Request',
        html: `
        <p>You requested a password reset. Click the link below to reset your password:</p>
        <a href="${resetLink}">Reset my password</a>
        <p>This link will expire in 1 hour.</p>
      `,
      });
    } catch (error) {
      console.log('error occur in forget password service');
      throw error;
    }
  }

  async resetPassword(password: string, resetToken: string): Promise<any> {
    try {
      const payload = await this.jwtService.verifyAsync(resetToken);
      console.log(payload, 's ahd ');
      console.log(resetToken);

      const existUser = await this.authRepository.findOneById(payload.sub);

      if (!existUser) {
        throw new Error('user not found ');
      }

      const hashedPassword = await _hashedPassword(password);

      existUser.password = hashedPassword;
      existUser.resetToken = null;
      existUser.resetTokenExpires = null;

      await this.authRepository.updateUser(existUser);

      return existUser;
    } catch (error) {
      console.log('error occur in reset password');
      throw error;
    }
  }

  async findAll(): Promise<IUser | {}> {
    try {
      return await this.authRepository.findAll();
    } catch (error) {
      console.log('error occur in fetching user', error);
      throw error;
    }
  }
}

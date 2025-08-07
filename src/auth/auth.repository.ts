import { Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { Model } from 'mongoose';
import { IUser, User } from './schema/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { catchError } from 'src/utils/response';

@Injectable()
export class AuthRepository {
  constructor(@InjectModel('User') private readonly userModel: Model<User>) {}

  async create(createAuthDto: CreateAuthDto): Promise<IUser> {
    try {
      return await new this.userModel(createAuthDto).save();
    } catch (error) {
      catchError(error);
    }
  }

  async findAll(): Promise<IUser | {}> {
    try {
      return await this.userModel.find();
    } catch (error) {
      catchError(error);
    }
  }
  //find user by email
  async findOne(email: string): Promise<IUser | null> {
    try {
      return await this.userModel.findOne({ email: email });
    } catch (error) {
      catchError(error);
    }
  }
  async updateUser(user: IUser): Promise<IUser | null> {
    try {
      return await this.userModel.findByIdAndUpdate(user._id, user, {
        new: true,
      });
    } catch (error) {
      catchError(error);
    }
  }
  async findOneByResetToken(resetToken: string): Promise<IUser | null> {
    try {
      return await this.userModel.findOne({ resetToken: resetToken });
    } catch (error) {
      catchError(error);
    }
  }

  async findOneById(id: string): Promise<IUser | null> {
    try {
      return await this.userModel.findById(id);
    } catch (error) {
      catchError(error);
    }
  }
  // remove(id: number) {
  //   return `This action removes a #${id} auth`;
  // }
}

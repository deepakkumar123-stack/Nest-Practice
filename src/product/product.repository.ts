import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { IProduct, Product } from './schema/product.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { catchError } from 'src/utils/response';

@Injectable()
export class ProductRepository {
  constructor(
    @InjectModel('Product') private readonly productModel: Model<Product>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<IProduct> {
    console.log(createProductDto, 'createProductDto');
    try {
      return await new this.productModel(createProductDto).save();
    } catch (error) {
      catchError(error);
    }
  }

  async findAll(): Promise<IProduct | {}> {
    try {
      return await this.productModel.find();
    } catch (error) {
      catchError(error);
    }
  }

  async findOne(id: string): Promise<IProduct | null> {
    try {
      return await this.productModel.findById(id);
    } catch (error) {
      catchError(error);
    }
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<IProduct | null> {
    try {
      const updatedProduct = await this.productModel.findByIdAndUpdate(
        id,
        updateProductDto,
        { new: true },
      );
      return updatedProduct;
    } catch (error) {
      catchError(error);
    }
  }

  async remove(id: string): Promise<IProduct | null> {
    console.log(id, 'id');
    try {
      return await this.productModel.findByIdAndDelete(id);
    } catch (error) {
      return error;
    }
  }
}

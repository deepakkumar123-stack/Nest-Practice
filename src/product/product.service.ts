import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductRepository } from './product.repository';
import { IProduct } from './schema/product.schema';

@Injectable()
export class ProductService {
  constructor(private readonly productRepository: ProductRepository) {}

  async create(createProductDto: CreateProductDto): Promise<IProduct> {
    try {
      return await this.productRepository.create(createProductDto);
    } catch (error) {
      console.log('error occur in create product');
      throw error;
    }
  }

  async findAll() {
    try {
      return await this.productRepository.findAll();
    } catch (error) {
      console.log('error occur in get all product');

      throw error;
    }
  }

  async findOne(id: string) {
    try {
      return await this.productRepository.findOne(id);
    } catch (error) {
      console.log('error occur in get product');

      throw error;
    }
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<IProduct | null> {
    try {
      return await this.productRepository.update(id, updateProductDto);
    } catch (error) {
      console.log('error occur in update product');

      throw error;
    }
  }

  async remove(id: string): Promise<IProduct | null> {
    try {
      return await this.productRepository.remove(id);
    } catch (error) {
      console.log('error occur in delete product');

      throw error;
    }
  }
}

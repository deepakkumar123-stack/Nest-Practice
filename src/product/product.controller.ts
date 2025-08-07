import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Res,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import type { Response } from 'express';
import { catchError, successResponse } from 'src/utils/response';
import { AuthGuard } from 'src/auth/auth-helper/middleware';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  async create(@Body() createProductDto: CreateProductDto) {
    try {
      const newProduct = await this.productService.create(createProductDto);
      return successResponse(
        'Products has been created successfully',
        newProduct,
        HttpStatus.CREATED,
      );
    } catch (err) {
      return catchError(err);
    }
  }
  @UseGuards(AuthGuard)
  @Get()
  async findAll() {
    try {
      const products = await this.productService.findAll();
      return successResponse(
        'Products has been fetched successfully',
        products,
        HttpStatus.OK,
      );
    } catch (err) {
      return catchError(err);
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      const product = await this.productService.findOne(id);
      return successResponse(
        'Product has been fetch successfully',
        product,
        HttpStatus.OK,
      );
    } catch (err) {
      return catchError(err);
    }
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    try {
      const product = await this.productService.update(id, updateProductDto);
      return successResponse(
        'Product has been updated successfully',
        product,
        HttpStatus.OK,
      );
    } catch (error) {
      catchError(error);
    }
  }

  @Delete(':id')
  async remove(@Res() response: Response, @Param('id') id: string) {
    try {
      const product = await this.productService.remove(id);
      return successResponse(
        'Product has been deleted successfully',
        product,
        HttpStatus.OK,
      );
    } catch (error) {
      return catchError(error);
    }
  }
}

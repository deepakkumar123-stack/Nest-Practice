import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  Max,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { ProductStatus } from '../enums/product.enum';
import { Type } from 'class-transformer';
import { DimensionsDto } from './dimension-dto';
import { Dimensions, IDimensions } from '../schema/dimension.schema';

export class CreateProductDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsNumber()
  price: number;

  @IsArray()
  @IsNotEmpty()
  @IsString({ each: true })
  @ArrayMinSize(5)
  @ArrayMaxSize(10)
  additionalinformation: string[];

  @IsArray()
  @IsNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => DimensionsDto)
  dimensions: IDimensions[];

  @IsNotEmpty()
  @IsEnum(ProductStatus)
  status: ProductStatus;
}

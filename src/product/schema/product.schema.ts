import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ProductStatus } from '../enums/product.enum';
import { HydratedDocument } from 'mongoose';
import { DimensionsSchema, IDimensions } from './dimension.schema';

export type IProduct = HydratedDocument<Product>;

@Schema()
export class Product {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true, type: Number })
  price: number;

  @Prop({ required: true, type: [String] })
  additionalinformation: string[];

  @Prop({ required: true, type: [DimensionsSchema] })
  dimensions: IDimensions[];

  @Prop({ type: String, enum: ProductStatus })
  status: ProductStatus;
}
export const ProductSchema = SchemaFactory.createForClass(Product);

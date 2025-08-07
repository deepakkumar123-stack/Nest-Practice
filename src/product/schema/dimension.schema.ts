import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ProductStatus } from '../enums/product.enum';
import { HydratedDocument } from 'mongoose';

export type IDimensions = HydratedDocument<Dimensions>;

@Schema()
export class Dimensions {
  @Prop({ required: true })
  width: number;
  @Prop({ required: true })
  length: number;
  @Prop({ required: true })
  heigth: number;
}
export const DimensionsSchema = SchemaFactory.createForClass(Dimensions);

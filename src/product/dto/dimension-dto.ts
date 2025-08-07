import { IsNotEmpty, IsNumber } from 'class-validator';

export class DimensionsDto {
  @IsNotEmpty()
  @IsNumber()
  width: number;

  @IsNotEmpty()
  @IsNumber()
  heigth: number;

  @IsNotEmpty()
  @IsNumber()
  length: number;
}

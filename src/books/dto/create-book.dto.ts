import { IsString, IsInt, IsBoolean, Min } from 'class-validator';

export class CreateBookDto {
  @IsString()
  title: string;

  @IsString()
  author: string;

  @IsInt()
  @Min(0)
  price: number;

  @IsInt()
  @Min(1)
  pages: number;

  @IsInt()
  published_year: number;

  @IsBoolean()
  in_stock: boolean;
}
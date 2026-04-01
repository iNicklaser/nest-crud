import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';

  // create-task.dto.ts
export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  title:string

  @IsOptional()
  @IsString()
  description?:string
}
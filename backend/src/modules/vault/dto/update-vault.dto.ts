import { IsOptional } from 'class-validator';

export class UpdateVaultDto {
  @IsOptional()
  title?: string;

  @IsOptional()
  content?: string;
}
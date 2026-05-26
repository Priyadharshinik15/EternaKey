import { IsNotEmpty } from 'class-validator';

export class CreateVaultDto {
  @IsNotEmpty()
  title!: string;

  @IsNotEmpty()
  content!: string;
}
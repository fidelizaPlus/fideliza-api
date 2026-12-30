import { normalizeCnpj } from '@/shared/validators/cnpj.validator';
import { IsCnpj } from '@/shared/validators/is-cnpj.decorator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateEstablishmentDTO {
  @ApiProperty({
    example: 'Burger King',
    description: 'Fast food restaurant',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 'Fast Food',
    description: 'Fast food restaurant',
  })
  @IsString()
  @IsNotEmpty()
  type!: string;

  @ApiPropertyOptional({
    example: 'Logo',
    description: 'Burger King logo',
  })
  @IsOptional()
  @IsString()
  logo!: string;

  @ApiProperty({
    example: '12.ABC.345/01DE-35',
    description: 'Establishment CNPJ',
  })
  @Transform(({ value }: { value: unknown }) => normalizeCnpj(value) ?? value)
  @IsString()
  @IsNotEmpty()
  @IsCnpj()
  cnpj!: string;
}

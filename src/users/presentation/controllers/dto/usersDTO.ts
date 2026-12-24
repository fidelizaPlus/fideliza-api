import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString, Matches, MaxLength, MinLength } from 'class-validator';

/** Dados enviados no cadastro de um novo usuário. */
export class RegisterUserDTO {
  @ApiProperty({
    example: 'Peter Parker',
    description: 'User name',
  })
  @Transform(({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @Matches(/^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u)
  @MinLength(2)
  @MaxLength(100)
  name!: string;

  @ApiProperty({
    example: 'peterparker@gmail.com',
    description: 'User email',
  })
  @Transform(({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value))
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @ApiProperty({
    example: '123456789',
    description: 'User password',
    writeOnly: true,
    minLength: 9,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(9)
  password!: string;

  @ApiProperty({
    example: '123456789',
    description: 'Password confirmation',
    writeOnly: true,
    minLength: 9,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(9)
  passwordConfirmation!: string;
}

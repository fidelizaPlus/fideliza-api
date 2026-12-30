import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { IsCnpj } from './is-cnpj.decorator';

class TestCnpjDTO {
  @IsCnpj()
  cnpj!: unknown;
}

class CustomMessageCnpjDTO {
  @IsCnpj({ message: 'Invalid custom CNPJ' })
  cnpj!: unknown;
}

describe('IsCnpj decorator', () => {
  it('should pass validation for valid numeric CNPJs', async () => {
    const withMask = plainToInstance(TestCnpjDTO, { cnpj: '11.222.333/0001-81' });
    const withoutMask = plainToInstance(TestCnpjDTO, { cnpj: '11222333000181' });

    expect(await validate(withMask)).toHaveLength(0);
    expect(await validate(withoutMask)).toHaveLength(0);
  });

  it('should pass validation for valid alphanumeric CNPJs', async () => {
    const withMask = plainToInstance(TestCnpjDTO, { cnpj: '12.ABC.345/01DE-35' });
    const withoutMask = plainToInstance(TestCnpjDTO, { cnpj: '12ABC34501DE35' });

    expect(await validate(withMask)).toHaveLength(0);
    expect(await validate(withoutMask)).toHaveLength(0);
  });

  it('should fail validation for invalid CNPJ', async () => {
    const dto = plainToInstance(TestCnpjDTO, { cnpj: '11222333000191' });
    const errors = await validate(dto);

    expect(errors).toHaveLength(1);
    expect(errors[0].constraints?.isCnpj).toBe('cnpj must be a valid CNPJ');
  });

  it('should fail validation for non-string values', async () => {
    const dto = plainToInstance(TestCnpjDTO, { cnpj: 11222333000181 });
    const errors = await validate(dto);

    expect(errors).toHaveLength(1);
  });

  it('should support custom error message option', async () => {
    const dto = plainToInstance(CustomMessageCnpjDTO, { cnpj: 'invalid' });
    const errors = await validate(dto);

    expect(errors).toHaveLength(1);
    expect(errors[0].constraints?.isCnpj).toBe('Invalid custom CNPJ');
  });
});

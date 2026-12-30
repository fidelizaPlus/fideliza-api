import { calculateCheckDigit, formatCnpj, isValidCnpj, normalizeCnpj } from './cnpj.validator';

describe('CNPJ validator', () => {
  it('should accept valid numeric CNPJs with and without mask', () => {
    expect(isValidCnpj('11.222.333/0001-81')).toBe(true);
    expect(isValidCnpj('11222333000181')).toBe(true);
  });

  it('should accept valid alphanumeric CNPJs with and without mask', () => {
    expect(isValidCnpj('12.ABC.345/01DE-35')).toBe(true);
    expect(isValidCnpj('12ABC34501DE35')).toBe(true);
    expect(isValidCnpj('12.abc.345/01de-35')).toBe(true);
    expect(isValidCnpj('  12.ABC.345/01DE-35  ')).toBe(true);
  });

  it('should accept letters I, O, U, Q, F and zeroed alphanumeric root', () => {
    expect(isValidCnpj('IOUQF000000114')).toBe(true);
    expect(isValidCnpj('00000000E08G12')).toBe(true);
  });

  it('should accept CNPJs with remainders 0 and 1 on first and second check digits', () => {
    expect(isValidCnpj('00000007000103')).toBe(true);
    expect(isValidCnpj('00000009000100')).toBe(true);
    expect(isValidCnpj('00000002000180')).toBe(true);
    expect(isValidCnpj('00000004000170')).toBe(true);
  });

  it('should reject CNPJs with invalid check digits', () => {
    expect(isValidCnpj('11222333000191')).toBe(false);
    expect(isValidCnpj('11222333000182')).toBe(false);
    expect(isValidCnpj('12ABC34501DE44')).toBe(false);
  });

  it('should reject all-zero CNPJ', () => {
    expect(isValidCnpj('00000000000000')).toBe(false);
  });

  it('should reject CNPJs with invalid length, letters in check digits, or special chars', () => {
    expect(isValidCnpj('1234567890123')).toBe(false);
    expect(isValidCnpj('123456789012345')).toBe(false);
    expect(isValidCnpj('12ABC34501DE3A')).toBe(false);
    expect(isValidCnpj('12.ſBC.345/01DE-35')).toBe(false);
    expect(isValidCnpj('12.ıBC.345/01DE-35')).toBe(false);
    expect(isValidCnpj('12@BC34501DE35')).toBe(false);
  });

  it('should reject CNPJs with internal spaces, bad mask, empty strings, or non-strings', () => {
    expect(isValidCnpj('12 ABC34501DE35')).toBe(false);
    expect(isValidCnpj('12.ABC.345/01DE')).toBe(false);
    expect(isValidCnpj('12.ABC.345-01DE/35')).toBe(false);
    expect(isValidCnpj('')).toBe(false);
    expect(isValidCnpj('   ')).toBe(false);
    expect(isValidCnpj(null)).toBe(false);
    expect(isValidCnpj(undefined)).toBe(false);
    expect(isValidCnpj(11222333000181)).toBe(false);
  });

  it('should normalize valid CNPJs preserving leading zeros and letters', () => {
    expect(normalizeCnpj('12.abc.345/01de-35')).toBe('12ABC34501DE35');
    expect(normalizeCnpj('12ABC34501DE35')).toBe('12ABC34501DE35');
    expect(normalizeCnpj('00.000.007/0001-03')).toBe('00000007000103');
    expect(normalizeCnpj('  11.222.333/0001-81  ')).toBe('11222333000181');
  });

  it('should return null when normalizing invalid inputs', () => {
    expect(normalizeCnpj('12.ABC.345/01DE')).toBeNull();
    expect(normalizeCnpj('12$ABC34501DE35')).toBeNull();
    expect(normalizeCnpj('12.ſBC.345/01DE-35')).toBeNull();
    expect(normalizeCnpj('12.ıBC.345/01DE-35')).toBeNull();
    expect(normalizeCnpj('12 ABC34501DE35')).toBeNull();
    expect(normalizeCnpj(12345678000199)).toBeNull();
    expect(normalizeCnpj(null)).toBeNull();
    expect(normalizeCnpj(undefined)).toBeNull();
  });

  it('should format valid numeric and alphanumeric CNPJs without checking DVs', () => {
    expect(formatCnpj('12ABC34501DE35')).toBe('12.ABC.345/01DE-35');
    expect(formatCnpj('12.abc.345/01de-35')).toBe('12.ABC.345/01DE-35');
    expect(formatCnpj('00000007000103')).toBe('00.000.007/0001-03');
    expect(formatCnpj('12abc34501de99')).toBe('12.ABC.345/01DE-99');
  });

  it('should return null when formatting invalid structures', () => {
    expect(formatCnpj('12.ABC.345/01DE')).toBeNull();
    expect(formatCnpj('invalid')).toBeNull();
    expect(formatCnpj(null)).toBeNull();
  });

  it('should calculate first and second check digits for official alphanumeric example', () => {
    expect(calculateCheckDigit('12ABC34501DE')).toBe(3);
    expect(calculateCheckDigit('12ABC34501DE3')).toBe(5);
  });

  it('should calculate check digits for remainders 0, 1, and greater than 1', () => {
    expect(calculateCheckDigit('000000070001')).toBe(0);
    expect(calculateCheckDigit('000000090001')).toBe(0);
    expect(calculateCheckDigit('0000000200018')).toBe(0);
    expect(calculateCheckDigit('0000000400017')).toBe(0);
    expect(calculateCheckDigit('112223330001')).toBe(8);
    expect(calculateCheckDigit('1122233300018')).toBe(1);
    expect(calculateCheckDigit('00000000E08G')).toBe(1);
    expect(calculateCheckDigit('00000000E08G1')).toBe(2);
    expect(calculateCheckDigit('IOUQF0000001')).toBe(1);
    expect(calculateCheckDigit('IOUQF00000011')).toBe(4);
  });
});

import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { isValidCnpj } from './cnpj.validator';

/** Constraint do class-validator que delega a validação de CNPJ para `isValidCnpj`. */
@ValidatorConstraint({ name: 'isCnpj', async: false })
export class IsCnpjConstraint implements ValidatorConstraintInterface {
  /** Retorna true quando o valor informado é um CNPJ numérico ou alfanumérico válido. */
  validate(value: unknown): boolean {
    return isValidCnpj(value);
  }

  /** Mensagem padrão exibida quando a validação do CNPJ falha. */
  defaultMessage(args: ValidationArguments): string {
    return `${args.property} must be a valid CNPJ`;
  }
}

/** Decorator do class-validator para validar CNPJs numéricos e alfanuméricos em DTOs. */
export function IsCnpj(validationOptions?: ValidationOptions) {
  return (object: object, propertyName: string): void => {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsCnpjConstraint,
    });
  };
}

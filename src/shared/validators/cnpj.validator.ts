const CNPJ_UNMASKED_REGEX = /^[A-Za-z0-9]{12}[0-9]{2}$/;
const CNPJ_MASKED_REGEX =
  /^[A-Za-z0-9]{2}\.[A-Za-z0-9]{3}\.[A-Za-z0-9]{3}\/[A-Za-z0-9]{4}-[0-9]{2}$/;

const FIRST_DIGIT_WEIGHTS = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const SECOND_DIGIT_WEIGHTS = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

/** Normaliza um CNPJ (numérico ou alfanumérico) removendo a máscara sem validar os DVs. */
export function normalizeCnpj(value: unknown): string | null {
  if (typeof value !== 'string') return null;

  const trimmed = value.trim();

  // Valida caracteres ASCII antes do toUpperCase() para evitar conversão de ſ e ı.
  const isUnmasked = CNPJ_UNMASKED_REGEX.test(trimmed);
  const isMasked = CNPJ_MASKED_REGEX.test(trimmed);

  if (!isUnmasked && !isMasked) return null;

  return trimmed.replace(/[./-]/g, '').toUpperCase();
}

/** Calcula um dígito verificador (DV) do CNPJ pelo algoritmo Módulo 11. */
export function calculateCheckDigit(base: string): number {
  if (base.length !== 12 && base.length !== 13) {
    throw new Error('CNPJ base must have 12 or 13 characters');
  }

  // Usa os pesos oficiais da Receita Federal para o 1º DV (12 chars) ou 2º DV (13 chars).
  const weights = base.length === 12 ? FIRST_DIGIT_WEIGHTS : SECOND_DIGIT_WEIGHTS;
  let sum = 0;

  for (let i = 0; i < base.length; i += 1) {
    // Converte o caractere (0-9 e A-Z) pela tabela ASCII menos 48.
    const value = base.charCodeAt(i) - 48;
    sum += value * weights[i];
  }

  const remainder = sum % 11;

  return remainder < 2 ? 0 : 11 - remainder;
}

/** Valida a estrutura e os dois dígitos verificadores de um CNPJ numérico ou alfanumérico. */
export function isValidCnpj(value: unknown): boolean {
  const normalized = normalizeCnpj(value);
  if (!normalized) return false;

  // Regra do projeto: 00000000000000 passa no Módulo 11, mas é rejeitado.
  if (normalized === '00000000000000') return false;

  const base = normalized.slice(0, 12);
  const firstDigit = calculateCheckDigit(base);
  const secondDigit = calculateCheckDigit(`${base}${firstDigit}`);

  return normalized.slice(12) === `${firstDigit}${secondDigit}`;
}

/** Formata um CNPJ estruturalmente válido no padrão `AA.AAA.AAA/AAAA-00` em maiúsculas. */
export function formatCnpj(value: unknown): string | null {
  const normalized = normalizeCnpj(value);
  if (!normalized) return null;

  const part1 = normalized.slice(0, 2);
  const part2 = normalized.slice(2, 5);
  const part3 = normalized.slice(5, 8);
  const part4 = normalized.slice(8, 12);
  const digits = normalized.slice(12, 14);

  return `${part1}.${part2}.${part3}/${part4}-${digits}`;
}

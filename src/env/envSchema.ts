import { z } from 'zod';

const emptyToUndefined = (value: unknown) =>
  typeof value === 'string' && value.trim() === '' ? undefined : value;

/** Valida as variáveis de ambiente exigidas para iniciar a aplicação. */
export const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  PORT: z.preprocess(emptyToUndefined, z.coerce.number().int().min(1).max(65535).default(3001)),
  LOG_LEVEL: z.preprocess(
    emptyToUndefined,
    z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).optional(),
  ),
  NODE_ENV: z.enum(['dev', 'production', 'test']).default('dev'),
  SUPABASE_URL: z.string().min(1),
  SUPABASE_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE: z.string().min(1),
});

export type Env = z.infer<typeof envSchema>;

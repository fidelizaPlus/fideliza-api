import { z } from 'zod';

/** Valida as variáveis de ambiente exigidas para iniciar a aplicação. */
export const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  PORT: z.preprocess(
    (value) => (typeof value === 'string' && value.trim() === '' ? undefined : value),
    z.coerce.number().int().min(1).max(65535).default(3001),
  ),
  NODE_ENV: z.enum(['dev', 'production', 'test']).default('dev'),
  SUPABASE_URL: z.string().min(1),
  SUPABASE_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE: z.string().min(1),
});

export type Env = z.infer<typeof envSchema>;

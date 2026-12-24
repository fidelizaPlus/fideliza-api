import type { Request } from 'express';
import { User } from '@/users/domain/entity/user.entity';

/** Requisição HTTP que já carrega o usuário autenticado. */
export interface AuthenticatedRequest extends Request {
  user: User;
}

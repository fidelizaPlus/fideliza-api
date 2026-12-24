/** Dados usados para criar o registro local de um usuário já autenticado. */
export interface CreateUserInput {
  name: string;
  email: string;
  authUserId: string;
}

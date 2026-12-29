/** Representa um estabelecimento do domínio vinculado a um gestor. */
export class Establishment {
  constructor(
    readonly id: string,
    readonly userId: string,
    readonly name: string,
    readonly type: string,
    readonly logo: string | null,
    readonly cnpj: string,
    readonly createdAt: Date,
    readonly updatedAt: Date,
    readonly deletedAt?: Date,
  ) {}
}

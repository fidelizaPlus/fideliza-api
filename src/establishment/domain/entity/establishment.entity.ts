export class Establishment {
  constructor(
    readonly id: string,
    readonly userId: string,
    readonly name: string,
    readonly type: string,
    readonly logo: string | null,
    readonly cnpj: string,
  ) {}
}

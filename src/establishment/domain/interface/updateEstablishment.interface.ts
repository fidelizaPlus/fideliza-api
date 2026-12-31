/** Dados opcionais enviados para atualizar um estabelecimento. */
export interface IUpdateEstablishment {
  name?: string;
  type?: string;
  logo?: string | null;
}

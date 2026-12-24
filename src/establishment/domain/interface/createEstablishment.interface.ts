/** Dados necessários para cadastrar um estabelecimento. */
export interface ICreateEstablishment {
  userId: string;
  name: string;
  type: string;
  logo?: string;
  cnpj: string;
  //adress: Adress
}

import { Establishment } from '../entity/establishment.entity';
import { ICreateEstablishment } from './createEstablishment.interface';

/** Contrato de persistência para operações de estabelecimento. */
export interface IEstablishmentRepository {
  createEstablishment(data: ICreateEstablishment): Promise<Establishment>;
  findEstablishmentById(id: string): Promise<Establishment | null>;
  findEstablishmentByCnpj(cnpj: string): Promise<Establishment | null>;
  findEstablishmentsByName(name: string): Promise<Establishment[]>;
  findEstablishmentsByType(type: string[]): Promise<Establishment[]>;
  findEstablishmentByManager(userId: string): Promise<Establishment | null>;
  saveEstablishment(establishment: Establishment): Promise<void>;
  deleteEstablishment(id: string): Promise<void>;
  updateEstablishment(establishment: Establishment): Promise<Establishment>;
}

// injection token
export const ESTABLISHMENT_REPOSITORY = Symbol('ESTABLISHMENT_REPOSITORY ');

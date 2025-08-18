/**
 * Tipos para el dominio de empresas
 */

/**
 * Enum para los tamaños de empresa permitidos
 */
export enum CompanySize {
  SMALL = "small",
  MEDIUM = "medium",
  LARGE = "large"
}

export interface Company {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  industry: string;
  size: CompanySize;
  created_at: string;
  updated_at: string;
}

export interface CreateCompanyRequest {
  name: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  industry: string;
  size: CompanySize;
}

export type CompanyListResponse = Company[];

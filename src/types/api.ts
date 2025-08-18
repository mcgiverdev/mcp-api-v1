/**
 * Tipos base para las respuestas de API
 */
export interface ApiResponse<T> {
  data: T;
  links?: {
    first?: string;
    last?: string;
    prev?: string;
    next?: string;
  };
  meta?: {
    current_page?: number;
    from?: number;
    last_page?: number;
    per_page?: number;
    to?: number;
    total?: number;
  };
}

export interface ApiError {
  message: string;
  status: number;
  details?: any;
}

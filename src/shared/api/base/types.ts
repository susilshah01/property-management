// Base types for generic CRUD operations

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface BaseFilters {
  search?: string;
  dateFrom?: string;
  dateTo?: string;
}

export interface ListParams<TFilters = BaseFilters> extends PaginationParams {
  filters?: TFilters;
}

export type CreateRequest<T extends BaseEntity> = Omit<T, 'id' | 'createdAt' | 'updatedAt'>;

export type UpdateRequest<T extends BaseEntity> = Partial<Omit<T, 'id' | 'createdAt' | 'updatedAt'>>;

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
  status?: number;
}

export interface CrudOperations<TEntity, TCreateRequest, TUpdateRequest, TFilters> {
  getList(params?: ListParams<TFilters>): Promise<PaginatedResponse<TEntity>>;
  getById(id: string): Promise<TEntity>;
  create(data: TCreateRequest): Promise<TEntity>;
  update(id: string, data: TUpdateRequest): Promise<TEntity>;
  delete(id: string): Promise<void>;
}

export interface ServiceConfig {
  baseEndpoint: string;
}

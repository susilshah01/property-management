import { api } from '../client';
import {
  BaseEntity,
  ApiResponse,
  PaginatedResponse,
  ListParams,
  CrudOperations,
  ServiceConfig,
  ApiError
} from './types';

export abstract class BaseService<
  TEntity extends BaseEntity,
  TCreateRequest,
  TUpdateRequest,
  TFilters = {}
> implements CrudOperations<TEntity, TCreateRequest, TUpdateRequest, TFilters> {
  
  protected config: ServiceConfig;
  
  constructor(config: ServiceConfig) {
    this.config = config;
  }

  /**
   * Get paginated list of entities with optional filters
   */
  async getList(params: ListParams<TFilters> = {}): Promise<PaginatedResponse<TEntity>> {
    const { page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc', filters = {} } = params;
    
    const queryParams = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      sortBy,
      sortOrder,
      ...this.serializeFilters(filters as TFilters)
    });

    const response = await api.get<PaginatedResponse<TEntity>>(
      `${this.config.baseEndpoint}?${queryParams}`
    );
    return response.data;
  }

  /**
   * Get a single entity by ID
   */
  async getById(id: string): Promise<TEntity> {
    const response = await api.get<ApiResponse<TEntity>>(
      `${this.config.baseEndpoint}/${id}`
    );
    return response.data.data;
  }

  /**
   * Create a new entity
   */
  async create(data: TCreateRequest): Promise<TEntity> {
    const response = await api.post<ApiResponse<TEntity>>(
      this.config.baseEndpoint,
      data
    );
    return response.data.data;
  }

  /**
   * Update an existing entity
   */
  async update(id: string, data: TUpdateRequest): Promise<TEntity> {
    const response = await api.put<ApiResponse<TEntity>>(
      `${this.config.baseEndpoint}/${id}`,
      data
    );
    return response.data.data;
  }

  /**
   * Delete an entity
   */
  async delete(id: string): Promise<void> {
    await api.delete(`${this.config.baseEndpoint}/${id}`);
  }

  /**
   * Serialize filters for query parameters
   */
  protected serializeFilters(filters: TFilters): Record<string, string> {
    const serialized: Record<string, string> = {};
    
    Object.entries(filters as Record<string, any>).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        serialized[key] = String(value);
      }
    });
    
    return serialized;
  }

  /**
   * Handle API errors consistently
   */
  protected handleError(error: any): never {
    const apiError: ApiError = {
      message: error.response?.data?.message || error.message || 'An unexpected error occurred',
      code: error.response?.data?.code,
      details: error.response?.data?.details,
      status: error.response?.status
    };
    
    throw apiError;
  }

  /**
   * Custom endpoint operations - can be overridden by subclasses
   */
  protected async customOperation<TResult>(
    endpoint: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'POST',
    data?: any
  ): Promise<TResult> {
    try {
      let response;
      const url = `${this.config.baseEndpoint}/${endpoint}`;
      
      switch (method) {
        case 'GET':
          response = await api.get<ApiResponse<TResult>>(url);
          break;
        case 'POST':
          response = await api.post<ApiResponse<TResult>>(url, data);
          break;
        case 'PUT':
          response = await api.put<ApiResponse<TResult>>(url, data);
          break;
        case 'DELETE':
          response = await api.delete<ApiResponse<TResult>>(url);
          break;
      }
      
      return response.data.data;
    } catch (error) {
      this.handleError(error);
    }
  }
}

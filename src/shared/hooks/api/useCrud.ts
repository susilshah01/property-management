import { useState, useEffect, useCallback } from 'react';
import { message } from 'antd';
import {
  BaseEntity,
  PaginatedResponse,
  ListParams,
  CrudOperations,
  ApiError
} from '../../api/base/types';

export interface UseCrudOptions<TFilters> {
  initialParams?: ListParams<TFilters>;
  autoFetch?: boolean;
  onSuccess?: (operation: string, data?: any) => void;
  onError?: (operation: string, error: ApiError) => void;
}

export interface UseCrudReturn<TEntity, TCreateRequest, TUpdateRequest, TFilters> {
  // Data state
  items: TEntity[];
  loading: boolean;
  error: string | null;
  
  // Pagination state
  total: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  
  // Operations
  refetch: () => Promise<void>;
  create: (data: TCreateRequest) => Promise<TEntity | null>;
  update: (id: string, data: TUpdateRequest) => Promise<TEntity | null>;
  remove: (id: string) => Promise<boolean>;
  
  // State management
  setParams: (params: Partial<ListParams<TFilters>>) => void;
  setFilters: (filters: Partial<TFilters>) => void;
  setPage: (page: number) => void;
  setSorting: (sortBy: string, sortOrder: 'asc' | 'desc') => void;
}

export function useCrud<
  TEntity extends BaseEntity,
  TCreateRequest,
  TUpdateRequest,
  TFilters = {}
>(
  service: CrudOperations<TEntity, TCreateRequest, TUpdateRequest, TFilters>,
  options: UseCrudOptions<TFilters> = {}
): UseCrudReturn<TEntity, TCreateRequest, TUpdateRequest, TFilters> {
  
  const {
    initialParams = {},
    autoFetch = true,
    onSuccess,
    onError
  } = options;

  // State
  const [items, setItems] = useState<TEntity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [params, setParamsState] = useState<ListParams<TFilters>>(initialParams);
  const [paginationData, setPaginationData] = useState({
    total: 0,
    currentPage: 1,
    totalPages: 0,
    pageSize: 10
  });

  // Fetch data
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response: PaginatedResponse<TEntity> = await service.getList(params);
      setItems(response.data);
      setPaginationData({
        total: response.total,
        currentPage: response.page,
        totalPages: response.totalPages,
        pageSize: response.limit
      });
      onSuccess?.('fetch', response);
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to fetch data';
      setError(errorMessage);
      message.error(errorMessage);
      onError?.('fetch', err);
    } finally {
      setLoading(false);
    }
  }, [service, params, onSuccess, onError]);

  // Create operation
  const create = useCallback(async (data: TCreateRequest): Promise<TEntity | null> => {
    try {
      const newItem = await service.create(data);
      message.success('Item created successfully');
      await fetchData(); // Refresh the list
      onSuccess?.('create', newItem);
      return newItem;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to create item';
      message.error(errorMessage);
      onError?.('create', err);
      return null;
    }
  }, [service, fetchData, onSuccess, onError]);

  // Update operation
  const update = useCallback(async (id: string, data: TUpdateRequest): Promise<TEntity | null> => {
    try {
      const updatedItem = await service.update(id, data);
      message.success('Item updated successfully');
      await fetchData(); // Refresh the list
      onSuccess?.('update', updatedItem);
      return updatedItem;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to update item';
      message.error(errorMessage);
      onError?.('update', err);
      return null;
    }
  }, [service, fetchData, onSuccess, onError]);

  // Delete operation
  const remove = useCallback(async (id: string): Promise<boolean> => {
    try {
      await service.delete(id);
      message.success('Item deleted successfully');
      await fetchData(); // Refresh the list
      onSuccess?.('delete', { id });
      return true;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to delete item';
      message.error(errorMessage);
      onError?.('delete', err);
      return false;
    }
  }, [service, fetchData, onSuccess, onError]);

  // Parameter management
  const setParams = useCallback((newParams: Partial<ListParams<TFilters>>) => {
    setParamsState(prev => ({ ...prev, ...newParams }));
  }, []);

  const setFilters = useCallback((filters: Partial<TFilters>) => {
    setParamsState(prev => ({
      ...prev,
      filters: { ...prev.filters, ...filters } as TFilters,
      page: 1 // Reset to first page when filtering
    }));
  }, []);

  const setPage = useCallback((page: number) => {
    setParamsState(prev => ({ ...prev, page }));
  }, []);

  const setSorting = useCallback((sortBy: string, sortOrder: 'asc' | 'desc') => {
    setParamsState(prev => ({ ...prev, sortBy, sortOrder, page: 1 }));
  }, []);

  // Auto-fetch on params change
  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, [fetchData, autoFetch]);

  return {
    // Data state
    items,
    loading,
    error,
    
    // Pagination state
    total: paginationData.total,
    currentPage: paginationData.currentPage,
    totalPages: paginationData.totalPages,
    pageSize: paginationData.pageSize,
    
    // Operations
    refetch: fetchData,
    create,
    update,
    remove,
    
    // State management
    setParams,
    setFilters,
    setPage,
    setSorting
  };
}

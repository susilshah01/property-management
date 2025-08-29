import { useState, useEffect, useCallback } from 'react';
import { message } from 'antd';
import {
  BaseEntity,
  CrudOperations,
  ApiError
} from '../../api/base/types';

export interface UseEntityOptions {
  autoFetch?: boolean;
  onSuccess?: (operation: string, data?: any) => void;
  onError?: (operation: string, error: ApiError) => void;
}

export interface UseEntityReturn<TEntity, TUpdateRequest> {
  // Data state
  entity: TEntity | null;
  loading: boolean;
  error: string | null;
  
  // Operations
  refetch: () => Promise<void>;
  update: (data: TUpdateRequest) => Promise<TEntity | null>;
  remove: () => Promise<boolean>;
  
  // State management
  setEntity: (entity: TEntity | null) => void;
}

export function useEntity<
  TEntity extends BaseEntity,
  TCreateRequest,
  TUpdateRequest,
  TFilters = {}
>(
  service: CrudOperations<TEntity, TCreateRequest, TUpdateRequest, TFilters>,
  id: string,
  options: UseEntityOptions = {}
): UseEntityReturn<TEntity, TUpdateRequest> {
  
  const {
    autoFetch = true,
    onSuccess,
    onError
  } = options;

  // State
  const [entity, setEntity] = useState<TEntity | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch entity
  const fetchEntity = useCallback(async () => {
    if (!id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await service.getById(id);
      setEntity(response);
      onSuccess?.('fetch', response);
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to fetch entity';
      setError(errorMessage);
      message.error(errorMessage);
      onError?.('fetch', err);
    } finally {
      setLoading(false);
    }
  }, [service, id, onSuccess, onError]);

  // Update operation
  const update = useCallback(async (data: TUpdateRequest): Promise<TEntity | null> => {
    if (!id) return null;
    
    try {
      const updatedEntity = await service.update(id, data);
      setEntity(updatedEntity);
      message.success('Entity updated successfully');
      onSuccess?.('update', updatedEntity);
      return updatedEntity;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to update entity';
      message.error(errorMessage);
      onError?.('update', err);
      return null;
    }
  }, [service, id, onSuccess, onError]);

  // Delete operation
  const remove = useCallback(async (): Promise<boolean> => {
    if (!id) return false;
    
    try {
      await service.delete(id);
      message.success('Entity deleted successfully');
      onSuccess?.('delete', { id });
      return true;
    } catch (err: any) {
      const errorMessage = err.message || 'Failed to delete entity';
      message.error(errorMessage);
      onError?.('delete', err);
      return false;
    }
  }, [service, id, onSuccess, onError]);

  // Auto-fetch on id change
  useEffect(() => {
    if (autoFetch && id) {
      fetchEntity();
    }
  }, [fetchEntity, autoFetch, id]);

  return {
    // Data state
    entity,
    loading,
    error,
    
    // Operations
    refetch: fetchEntity,
    update,
    remove,
    
    // State management
    setEntity
  };
}

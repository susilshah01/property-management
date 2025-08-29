import { notification } from 'antd';
import { ApiError } from '../api/base/types';

/**
 * Utility functions for API operations
 */

/**
 * Handle API errors consistently across the application
 */
export const handleApiError = (error: any, operation: string = 'operation'): ApiError => {
  const apiError: ApiError = {
    message: error.response?.data?.message || error.message || `Failed to perform ${operation}`,
    code: error.response?.data?.code,
    details: error.response?.data?.details,
    status: error.response?.status
  };

  // Show user-friendly error message
  notification.error({
    message: 'Error',
    description: apiError.message,
    placement: 'topRight',
  });
  
  return apiError;
};

/**
 * Show success message for API operations
 */
export const showSuccessMessage = (operation: string, entityName: string = 'item') => {
  const messages = {
    create: `${entityName} created successfully`,
    update: `${entityName} updated successfully`,
    delete: `${entityName} deleted successfully`,
    fetch: `${entityName} loaded successfully`
  };

  notification.success({
    message: 'Success',
    description: messages[operation as keyof typeof messages] || `${operation} completed successfully`,
    placement: 'topRight',
  });
};

/**
 * Format query parameters for API requests
 */
export const formatQueryParams = (params: Record<string, any>): URLSearchParams => {
  const queryParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        value.forEach(item => queryParams.append(key, String(item)));
      } else {
        queryParams.append(key, String(value));
      }
    }
  });
  
  return queryParams;
};

/**
 * Debounce function for search inputs
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Format file size for display
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

/**
 * Validate required fields
 */
export const validateRequiredFields = (
  data: Record<string, any>, 
  requiredFields: string[]
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  requiredFields.forEach(field => {
    if (!data[field] || (typeof data[field] === 'string' && data[field].trim() === '')) {
      errors.push(`${field} is required`);
    }
  });
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Generate unique ID for temporary records
 */
export const generateTempId = (): string => {
  return `temp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Deep clone object
 */
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};

/**
 * Check if object is empty
 */
export const isEmpty = (obj: any): boolean => {
  if (obj == null) return true;
  if (Array.isArray(obj)) return obj.length === 0;
  if (typeof obj === 'object') return Object.keys(obj).length === 0;
  if (typeof obj === 'string') return obj.trim() === '';
  return false;
};

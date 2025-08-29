/**
 * File Upload Components and Utilities
 * 
 * A comprehensive file upload solution with:
 * - Generic FileUpload component with multiple UI variants
 * - BatchFileUpload component for multiple file uploads
 * - useFileUpload hook for state management
 * - Predefined configurations for common use cases
 * - TypeScript support with proper interfaces
 */

export { default as FileUpload } from './FileUpload';
export type { FileUploadProps, FileUploadResponse } from './FileUpload';

export { default as BatchFileUpload } from './BatchFileUpload';
export type { BatchFileUploadProps, BatchUploadFile } from './BatchFileUpload';

export { useFileUpload } from './useFileUpload';
export type { UseFileUploadOptions, UseFileUploadReturn } from './useFileUpload';

export {
  UPLOAD_CONFIGS,
  type FileUploadConfig,
  type FileUploadError,
  type FileUploadStatus,
} from './FileUploadTypes';

// Re-export the main response type for convenience
export type { FileUploadResponse as UploadedFile } from './FileUploadTypes';

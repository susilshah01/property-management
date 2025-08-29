/**
 * Common types for file upload functionality
 */

export interface FileUploadResponse {
  id: string;
  url: string;
  filename: string;
  size: number;
  type: string;
  uploadedAt?: string;
  metadata?: Record<string, any>;
}

export interface FileUploadError {
  code: string;
  message: string;
  file?: string;
}

export type FileUploadStatus = 'idle' | 'uploading' | 'success' | 'error';

export interface FileUploadConfig {
  /**
   * Upload endpoint URL
   */
  uploadUrl: string;
  
  /**
   * Maximum file size in bytes
   */
  maxSize: number;
  
  /**
   * Allowed file types
   */
  allowedTypes: string[];
  
  /**
   * Maximum number of files
   */
  maxCount: number;
  
  /**
   * Custom headers for requests
   */
  headers?: Record<string, string>;
  
  /**
   * Additional form data
   */
  data?: Record<string, any>;
}

/**
 * Predefined upload configurations for common use cases
 */
export const UPLOAD_CONFIGS = {
  // Image uploads (avatars, property photos, etc.)
  IMAGES: {
    maxSize: 5 * 1024 * 1024, // 5MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    maxCount: 10,
  },
  
  // Document uploads (contracts, reports, etc.)
  DOCUMENTS: {
    maxSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ],
    maxCount: 5,
  },
  
  // Avatar/Profile pictures
  AVATAR: {
    maxSize: 2 * 1024 * 1024, // 2MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
    maxCount: 1,
  },
  
  // Property media (images + videos)
  PROPERTY_MEDIA: {
    maxSize: 20 * 1024 * 1024, // 20MB
    allowedTypes: [
      'image/jpeg', 'image/png', 'image/webp',
      'video/mp4', 'video/webm', 'video/quicktime'
    ],
    maxCount: 20,
  },
} as const;

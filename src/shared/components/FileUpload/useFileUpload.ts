import { useState, useCallback } from 'react';
import { FileUploadResponse } from './FileUpload';

export interface UseFileUploadOptions {
  /**
   * Maximum number of files allowed
   */
  maxCount?: number;
  
  /**
   * Initial file list
   */
  initialFiles?: FileUploadResponse[];
  
  /**
   * Callback when files change
   */
  onChange?: (files: FileUploadResponse[]) => void;
}

export interface UseFileUploadReturn {
  /**
   * Current file list
   */
  files: FileUploadResponse[];
  
  /**
   * Add files to the list
   */
  addFiles: (newFiles: FileUploadResponse[]) => void;
  
  /**
   * Remove a file from the list
   */
  removeFile: (fileId: string) => void;
  
  /**
   * Clear all files
   */
  clearFiles: () => void;
  
  /**
   * Get file IDs for form submission
   */
  getFileIds: () => string[];
  
  /**
   * Get file URLs for display
   */
  getFileUrls: () => string[];
  
  /**
   * Check if max count is reached
   */
  isMaxReached: boolean;
}

/**
 * Hook for managing file upload state
 */
export const useFileUpload = (options: UseFileUploadOptions = {}): UseFileUploadReturn => {
  const { maxCount = 1, initialFiles = [], onChange } = options;
  
  const [files, setFiles] = useState<FileUploadResponse[]>(initialFiles);

  const addFiles = useCallback((newFiles: FileUploadResponse[]) => {
    setFiles(prevFiles => {
      let updatedFiles = [...prevFiles, ...newFiles];
      
      // Limit to maxCount if specified
      if (maxCount > 0) {
        updatedFiles = updatedFiles.slice(-maxCount);
      }
      
      onChange?.(updatedFiles);
      return updatedFiles;
    });
  }, [maxCount, onChange]);

  const removeFile = useCallback((fileId: string) => {
    setFiles(prevFiles => {
      const updatedFiles = prevFiles.filter(file => file.id !== fileId);
      onChange?.(updatedFiles);
      return updatedFiles;
    });
  }, [onChange]);

  const clearFiles = useCallback(() => {
    setFiles([]);
    onChange?.([]);
  }, [onChange]);

  const getFileIds = useCallback(() => {
    return files.map(file => file.id);
  }, [files]);

  const getFileUrls = useCallback(() => {
    return files.map(file => file.url);
  }, [files]);

  const isMaxReached = maxCount > 0 && files.length >= maxCount;

  return {
    files,
    addFiles,
    removeFile,
    clearFiles,
    getFileIds,
    getFileUrls,
    isMaxReached,
  };
};

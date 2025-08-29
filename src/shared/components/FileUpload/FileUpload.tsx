import React, { useState } from 'react';
import { Upload, Button, message, Progress } from 'antd';
import { UploadOutlined, InboxOutlined, DeleteOutlined } from '@ant-design/icons';
import type { UploadProps, UploadFile } from 'antd/es/upload/interface';
import { notification } from 'antd';

export interface FileUploadResponse {
  id: string;
  url: string;
  filename: string;
  size: number;
  type: string;
}

export interface FileUploadProps {
  /**
   * Upload endpoint URL
   */
  uploadUrl?: string;
  
  /**
   * Maximum number of files allowed
   */
  maxCount?: number;
  
  /**
   * Accepted file types (e.g., ['image/*', '.pdf', '.doc'])
   */
  accept?: string;
  
  /**
   * Maximum file size in MB
   */
  maxSize?: number;
  
  /**
   * Upload type: 'button' | 'dragger' | 'picture-card'
   */
  uploadType?: 'button' | 'dragger' | 'picture-card';
  
  /**
   * Callback when files are successfully uploaded
   */
  onUploadSuccess?: (files: FileUploadResponse[]) => void;
  
  /**
   * Callback when files are removed
   */
  onRemove?: (file: FileUploadResponse) => void;
  
  /**
   * Initial file list
   */
  defaultFileList?: FileUploadResponse[];
  
  /**
   * Upload button text
   */
  buttonText?: string;
  
  /**
   * Upload description text
   */
  description?: string;
  
  /**
   * Whether to show upload list
   */
  showUploadList?: boolean;
  
  /**
   * Custom headers for upload request
   */
  headers?: Record<string, string>;
  
  /**
   * Additional form data to send with upload
   */
  data?: Record<string, any>;
  
  /**
   * Whether upload is disabled
   */
  disabled?: boolean;
  
  /**
   * Custom validation function
   */
  beforeUpload?: (file: File) => boolean | Promise<boolean>;
}

const FileUpload: React.FC<FileUploadProps> = ({
  uploadUrl = '/api/files/upload',
  maxCount = 1,
  accept,
  maxSize = 10, // 10MB default
  uploadType = 'button',
  onUploadSuccess,
  onRemove,
  defaultFileList = [],
  buttonText = 'Upload File',
  description = 'Click or drag file to this area to upload',
  showUploadList = true,
  headers = {},
  data = {},
  disabled = false,
  beforeUpload,
}) => {
  const [fileList, setFileList] = useState<UploadFile[]>(
    defaultFileList.map((file, index) => ({
      uid: file.id || `${index}`,
      name: file.filename,
      status: 'done',
      url: file.url,
      response: file,
    }))
  );
  const [uploading, setUploading] = useState(false);

  const handleBeforeUpload = async (file: File): Promise<boolean> => {
    // File size validation
    if (maxSize && file.size > maxSize * 1024 * 1024) {
      notification.error({
        message: 'File Too Large',
        description: `File size must be less than ${maxSize}MB`,
        placement: 'topRight',
      });
      return false;
    }

    // Custom validation
    if (beforeUpload) {
      const result = await beforeUpload(file);
      if (!result) return false;
    }

    return true;
  };

  const handleUpload = async (options: any) => {
    const { file, onSuccess, onError, onProgress } = options;
    
    setUploading(true);
    
    const formData = new FormData();
    formData.append('file', file);
    
    // Add additional data
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    try {
      const xhr = new XMLHttpRequest();
      
      // Track upload progress
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress({ percent });
        }
      });

      // Handle response
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const result: FileUploadResponse = JSON.parse(xhr.responseText);
            onSuccess(result, file);
            
            notification.success({
              message: 'Upload Successful',
              description: `${file.name} has been uploaded successfully`,
              placement: 'topRight',
            });
          } catch (parseError) {
            onError(new Error('Invalid response format'));
            notification.error({
              message: 'Upload Failed',
              description: 'Invalid response from server',
              placement: 'topRight',
            });
          }
        } else {
          const errorMessage = `Upload failed: ${xhr.statusText}`;
          onError(new Error(errorMessage));
          notification.error({
            message: 'Upload Failed',
            description: errorMessage,
            placement: 'topRight',
          });
        }
        setUploading(false);
      };

      // Handle errors
      xhr.onerror = () => {
        const errorMessage = 'Network error occurred during upload';
        onError(new Error(errorMessage));
        notification.error({
          message: 'Upload Failed',
          description: errorMessage,
          placement: 'topRight',
        });
        setUploading(false);
      };

      // Set headers
      Object.entries(headers).forEach(([key, value]) => {
        xhr.setRequestHeader(key, value);
      });

      // Send request
      xhr.open('POST', uploadUrl);
      xhr.send(formData);

    } catch (error: any) {
      onError(error);
      
      notification.error({
        message: 'Upload Failed',
        description: error.message || 'Failed to upload file',
        placement: 'topRight',
      });
      setUploading(false);
    }
  };

  const handleChange: UploadProps['onChange'] = (info) => {
    let newFileList = [...info.fileList];

    // Limit the number of files
    newFileList = newFileList.slice(-maxCount);

    // Update file list
    setFileList(newFileList);

    // Handle successful uploads
    const uploadedFiles = newFileList
      .filter(file => file.status === 'done' && file.response)
      .map(file => file.response as FileUploadResponse);

    if (uploadedFiles.length > 0 && onUploadSuccess) {
      onUploadSuccess(uploadedFiles);
    }
  };

  const handleRemove = (file: UploadFile) => {
    if (file.response && onRemove) {
      onRemove(file.response as FileUploadResponse);
    }
  };

  const uploadProps: UploadProps = {
    fileList,
    customRequest: handleUpload,
    beforeUpload: handleBeforeUpload,
    onChange: handleChange,
    onRemove: handleRemove,
    maxCount,
    accept,
    disabled: disabled || uploading,
    showUploadList,
  };

  // Render different upload types
  if (uploadType === 'dragger') {
    return (
      <Upload.Dragger {...uploadProps}>
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">{buttonText}</p>
        <p className="ant-upload-hint">{description}</p>
      </Upload.Dragger>
    );
  }

  if (uploadType === 'picture-card') {
    return (
      <Upload
        {...uploadProps}
        listType="picture-card"
      >
        {fileList.length >= maxCount ? null : (
          <div>
            <UploadOutlined />
            <div style={{ marginTop: 8 }}>{buttonText}</div>
          </div>
        )}
      </Upload>
    );
  }

  // Default button type
  return (
    <Upload {...uploadProps}>
      <Button 
        icon={<UploadOutlined />} 
        loading={uploading}
        disabled={disabled || (maxCount > 0 && fileList.length >= maxCount)}
      >
        {buttonText}
      </Button>
    </Upload>
  );
};

export default FileUpload;

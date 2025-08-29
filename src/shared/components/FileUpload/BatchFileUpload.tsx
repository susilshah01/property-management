import React, { useState, useCallback } from 'react';
import { Upload, Button, Progress, List, Card, Space, Typography } from 'antd';
import { UploadOutlined, InboxOutlined, DeleteOutlined, CheckCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import type { UploadFile } from 'antd/es/upload/interface';
import { notification } from 'antd';
import { FileUploadResponse } from './FileUploadTypes';

const { Text } = Typography;

export interface BatchUploadFile extends Omit<UploadFile, 'status'> {
  uploadResponse?: FileUploadResponse;
  uploadError?: string;
  status?: 'ready' | 'uploading' | 'done' | 'error' | 'removed';
}

export interface BatchFileUploadProps {
  /**
   * Upload endpoint URL
   */
  uploadUrl?: string;
  
  /**
   * Maximum number of files allowed
   */
  maxCount?: number;
  
  /**
   * Accepted file types
   */
  accept?: string;
  
  /**
   * Maximum file size in MB
   */
  maxSize?: number;
  
  /**
   * Upload type: 'button' | 'dragger'
   */
  uploadType?: 'button' | 'dragger';
  
  /**
   * Callback when all files are processed (success + failed)
   */
  onBatchComplete?: (results: { success: FileUploadResponse[]; failed: { file: File; error: string }[] }) => void;
  
  /**
   * Callback for individual file success
   */
  onFileSuccess?: (file: FileUploadResponse) => void;
  
  /**
   * Callback for individual file error
   */
  onFileError?: (file: File, error: string) => void;
  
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
  
  /**
   * Whether to upload files simultaneously or one by one
   */
  concurrent?: boolean;
  
  /**
   * Maximum concurrent uploads (only if concurrent is true)
   */
  maxConcurrent?: number;
}

const BatchFileUpload: React.FC<BatchFileUploadProps> = ({
  uploadUrl = '/api/files/batch-upload',
  maxCount = 10,
  accept,
  maxSize = 10,
  uploadType = 'dragger',
  onBatchComplete,
  onFileSuccess,
  onFileError,
  headers = {},
  data = {},
  disabled = false,
  beforeUpload,
  concurrent = false,
  maxConcurrent = 3,
}) => {
  const [fileList, setFileList] = useState<BatchUploadFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});

  const handleBeforeUpload = async (file: File): Promise<boolean> => {
    // File size validation
    if (maxSize && file.size > maxSize * 1024 * 1024) {
      notification.error({
        message: 'File Too Large',
        description: `${file.name} exceeds ${maxSize}MB limit`,
        placement: 'topRight',
      });
      return false;
    }

    // Custom validation
    if (beforeUpload) {
      const result = await beforeUpload(file);
      if (!result) return false;
    }

    return false; // Prevent automatic upload, we'll handle it manually
  };

  const uploadSingleFile = async (file: File): Promise<FileUploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    
    // Add additional data
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, String(value));
    });

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      
      // Track upload progress
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          setUploadProgress(prev => ({ ...prev, [file.name]: percent }));
        }
      });

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const result: FileUploadResponse = JSON.parse(xhr.responseText);
            resolve(result);
          } catch (parseError) {
            reject(new Error('Invalid response format'));
          }
        } else {
          reject(new Error(`Upload failed: ${xhr.statusText}`));
        }
      };

      xhr.onerror = () => {
        reject(new Error('Network error occurred during upload'));
      };

      // Set headers
      Object.entries(headers).forEach(([key, value]) => {
        xhr.setRequestHeader(key, value);
      });

      xhr.open('POST', uploadUrl);
      xhr.send(formData);
    });
  };

  const uploadFiles = async (files: File[]) => {
    setUploading(true);
    const results: { success: FileUploadResponse[]; failed: { file: File; error: string }[] } = {
      success: [],
      failed: []
    };

    try {
      if (concurrent) {
        // Upload files concurrently with limit
        const chunks = [];
        for (let i = 0; i < files.length; i += maxConcurrent) {
          chunks.push(files.slice(i, i + maxConcurrent));
        }

        for (const chunk of chunks) {
          const promises = chunk.map(async (file) => {
            try {
              const result = await uploadSingleFile(file);
              results.success.push(result);
              onFileSuccess?.(result);
              
              // Update file list with success status
              setFileList(prev => prev.map(f => 
                f.name === file.name 
                  ? { ...f, status: 'done', uploadResponse: result }
                  : f
              ));
            } catch (error: any) {
              const errorMessage = error.message || 'Upload failed';
              results.failed.push({ file, error: errorMessage });
              onFileError?.(file, errorMessage);
              
              // Update file list with error status
              setFileList(prev => prev.map(f => 
                f.name === file.name 
                  ? { ...f, status: 'error', uploadError: errorMessage }
                  : f
              ));
            }
          });

          await Promise.all(promises);
        }
      } else {
        // Upload files sequentially
        for (const file of files) {
          try {
            const result = await uploadSingleFile(file);
            results.success.push(result);
            onFileSuccess?.(result);
            
            setFileList(prev => prev.map(f => 
              f.name === file.name 
                ? { ...f, status: 'done', uploadResponse: result }
                : f
            ));
          } catch (error: any) {
            const errorMessage = error.message || 'Upload failed';
            results.failed.push({ file, error: errorMessage });
            onFileError?.(file, errorMessage);
            
            setFileList(prev => prev.map(f => 
              f.name === file.name 
                ? { ...f, status: 'error', uploadError: errorMessage }
                : f
            ));
          }
        }
      }

      // Show summary notification
      if (results.success.length > 0 && results.failed.length === 0) {
        notification.success({
          message: 'Batch Upload Successful',
          description: `All ${results.success.length} files uploaded successfully`,
          placement: 'topRight',
        });
      } else if (results.success.length > 0 && results.failed.length > 0) {
        notification.warning({
          message: 'Partial Upload Success',
          description: `${results.success.length} files uploaded, ${results.failed.length} failed`,
          placement: 'topRight',
        });
      } else if (results.failed.length > 0) {
        notification.error({
          message: 'Batch Upload Failed',
          description: `All ${results.failed.length} files failed to upload`,
          placement: 'topRight',
        });
      }

      onBatchComplete?.(results);
    } finally {
      setUploading(false);
      setUploadProgress({});
    }
  };

  const handleFileSelect = useCallback((info: any) => {
    const { fileList: newFileList } = info;
    
    // Limit the number of files
    const limitedFileList = newFileList.slice(-maxCount);
    
    setFileList(limitedFileList.map((file: any) => ({
      ...file,
      status: 'ready' as any,
    })));
  }, [maxCount]);

  const handleStartUpload = () => {
    const filesToUpload = fileList
      .filter(file => file.status === 'ready')
      .map(file => file.originFileObj as File);
    
    if (filesToUpload.length > 0) {
      uploadFiles(filesToUpload);
    }
  };

  const handleRemoveFile = (file: BatchUploadFile) => {
    setFileList(prev => prev.filter(f => f.uid !== file.uid));
  };

  const handleClearAll = () => {
    setFileList([]);
    setUploadProgress({});
  };

  const readyFiles = fileList.filter(f => f.status === 'ready').length;
  const uploadingFiles = fileList.filter(f => f.status === 'uploading').length;
  const successFiles = fileList.filter(f => f.status === 'done').length;
  const errorFiles = fileList.filter(f => f.status === 'error').length;

  const uploadProps = {
    multiple: true,
    beforeUpload: handleBeforeUpload,
    onChange: handleFileSelect,
    fileList: [],
    maxCount,
    accept,
    disabled: disabled || uploading,
    showUploadList: false,
  };

  return (
    <div>
      {/* Upload Area */}
      {uploadType === 'dragger' ? (
        <Upload.Dragger {...uploadProps}>
          <p className="ant-upload-drag-icon">
            <InboxOutlined />
          </p>
          <p className="ant-upload-text">Click or drag files to this area to upload</p>
          <p className="ant-upload-hint">
            Support for batch upload. Select multiple files at once.
          </p>
        </Upload.Dragger>
      ) : (
        <Upload {...uploadProps}>
          <Button icon={<UploadOutlined />} disabled={disabled || uploading}>
            Select Files for Batch Upload
          </Button>
        </Upload>
      )}

      {/* File List */}
      {fileList.length > 0 && (
        <Card 
          title="Selected Files" 
          style={{ marginTop: 16 }}
          extra={
            <Space>
              <Text type="secondary">
                Ready: {readyFiles} | Success: {successFiles} | Failed: {errorFiles}
              </Text>
              <Button size="small" onClick={handleClearAll} disabled={uploading}>
                Clear All
              </Button>
            </Space>
          }
        >
          <List
            dataSource={fileList}
            renderItem={(file) => (
              <List.Item
                actions={[
                  <Button
                    type="text"
                    icon={<DeleteOutlined />}
                    onClick={() => handleRemoveFile(file)}
                    disabled={uploading}
                    size="small"
                  />
                ]}
              >
                <List.Item.Meta
                  avatar={
                    file.status === 'done' ? (
                      <CheckCircleOutlined style={{ color: '#52c41a' }} />
                    ) : file.status === 'error' ? (
                      <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />
                    ) : (
                      <UploadOutlined style={{ color: '#1890ff' }} />
                    )
                  }
                  title={file.name}
                  description={
                    <div>
                      <Text type="secondary">
                        {(file.size! / 1024 / 1024).toFixed(2)} MB
                      </Text>
                      {file.status === 'error' && file.uploadError && (
                        <div>
                          <Text type="danger">{file.uploadError}</Text>
                        </div>
                      )}
                      {uploadProgress[file.name!] !== undefined && (
                        <Progress 
                          percent={uploadProgress[file.name!]} 
                          size="small" 
                          style={{ marginTop: 4 }}
                        />
                      )}
                    </div>
                  }
                />
              </List.Item>
            )}
          />
          
          {readyFiles > 0 && (
            <div style={{ marginTop: 16, textAlign: 'center' }}>
              <Button
                type="primary"
                onClick={handleStartUpload}
                loading={uploading}
                disabled={readyFiles === 0}
              >
                Upload {readyFiles} File{readyFiles > 1 ? 's' : ''}
              </Button>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};

export default BatchFileUpload;

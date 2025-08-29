# File Upload Component

A comprehensive, reusable file upload solution built with Ant Design components.

## Features

- **Multiple UI Types**: Button, Dragger, Picture Card
- **File Validation**: Size, type, and custom validation
- **API Integration**: Automatic upload with progress tracking
- **State Management**: Built-in hook for managing upload state
- **TypeScript Support**: Full type safety
- **Notification System**: Success/error notifications
- **Predefined Configs**: Common upload scenarios

## Basic Usage

```tsx
import { FileUpload, useFileUpload } from '@/shared/components/FileUpload';

function MyForm() {
  const { files, addFiles, removeFile, getFileIds } = useFileUpload({
    maxCount: 5,
    onChange: (files) => console.log('Files changed:', files)
  });

  return (
    <FileUpload
      uploadUrl="/api/files/upload"
      maxCount={5}
      accept="image/*"
      maxSize={5}
      onUploadSuccess={addFiles}
      onRemove={removeFile}
      buttonText="Upload Images"
    />
  );
}
```

## Upload Types

### Button Upload (Default)
```tsx
<FileUpload
  uploadType="button"
  buttonText="Upload File"
  maxCount={1}
/>
```

### Drag & Drop
```tsx
<FileUpload
  uploadType="dragger"
  description="Drag files here or click to upload"
  maxCount={10}
/>
```

### Picture Card (for images)
```tsx
<FileUpload
  uploadType="picture-card"
  accept="image/*"
  maxCount={6}
/>
```

## Predefined Configurations

```tsx
import { UPLOAD_CONFIGS } from '@/shared/components/FileUpload';

// For property images
<FileUpload
  {...UPLOAD_CONFIGS.PROPERTY_MEDIA}
  uploadUrl="/api/property/media"
/>

// For documents
<FileUpload
  {...UPLOAD_CONFIGS.DOCUMENTS}
  uploadUrl="/api/documents/upload"
/>

// For avatars
<FileUpload
  {...UPLOAD_CONFIGS.AVATAR}
  uploadUrl="/api/user/avatar"
/>
```

## Form Integration

```tsx
import { Form, Button } from 'antd';
import { FileUpload, useFileUpload } from '@/shared/components/FileUpload';

function PropertyForm() {
  const [form] = Form.useForm();
  const { files, addFiles, removeFile, getFileIds } = useFileUpload({
    maxCount: 10
  });

  const onFinish = (values: any) => {
    const formData = {
      ...values,
      imageIds: getFileIds(), // Send file IDs to backend
    };
    
    // Submit form with file IDs
    console.log('Form data:', formData);
  };

  return (
    <Form form={form} onFinish={onFinish}>
      <Form.Item label="Property Images">
        <FileUpload
          uploadUrl="/api/property/images"
          uploadType="picture-card"
          accept="image/*"
          maxCount={10}
          maxSize={5}
          onUploadSuccess={addFiles}
          onRemove={removeFile}
        />
      </Form.Item>
      
      <Form.Item>
        <Button type="primary" htmlType="submit">
          Submit Property
        </Button>
      </Form.Item>
    </Form>
  );
}
```

## API Response Format

Your backend should return this format:

```json
{
  "id": "file_123456",
  "url": "https://example.com/files/image.jpg",
  "filename": "property-image.jpg",
  "size": 1024000,
  "type": "image/jpeg",
  "uploadedAt": "2024-01-01T00:00:00Z"
}
```

## Props Reference

### FileUpload Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `uploadUrl` | string | `/api/files/upload` | Upload endpoint |
| `maxCount` | number | 1 | Maximum files allowed |
| `accept` | string | - | Accepted file types |
| `maxSize` | number | 10 | Max file size in MB |
| `uploadType` | 'button' \| 'dragger' \| 'picture-card' | 'button' | Upload UI type |
| `onUploadSuccess` | (files) => void | - | Success callback |
| `onRemove` | (file) => void | - | Remove callback |
| `buttonText` | string | 'Upload File' | Button text |
| `disabled` | boolean | false | Disable upload |

### useFileUpload Hook

```tsx
const {
  files,           // Current file list
  addFiles,        // Add files to list
  removeFile,      // Remove file by ID
  clearFiles,      // Clear all files
  getFileIds,      // Get array of file IDs
  getFileUrls,     // Get array of file URLs
  isMaxReached,    // Whether max count reached
} = useFileUpload({
  maxCount: 5,
  initialFiles: [],
  onChange: (files) => {}
});
```

## Examples

### Document Upload with Validation
```tsx
<FileUpload
  uploadUrl="/api/documents/upload"
  uploadType="dragger"
  accept=".pdf,.doc,.docx"
  maxSize={10}
  maxCount={3}
  beforeUpload={(file) => {
    if (file.name.includes('confidential')) {
      notification.error({
        message: 'Invalid File',
        description: 'Confidential files are not allowed'
      });
      return false;
    }
    return true;
  }}
  onUploadSuccess={(files) => {
    console.log('Uploaded documents:', files);
  }}
/>
```

### Multiple File Types
```tsx
<FileUpload
  uploadUrl="/api/mixed/upload"
  accept="image/*,.pdf,.doc,.docx"
  maxCount={5}
  maxSize={15}
  data={{ category: 'property-docs' }}
  headers={{ 'X-Upload-Type': 'mixed' }}
/>
```

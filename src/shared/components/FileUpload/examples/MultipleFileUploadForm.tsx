import React from 'react';
import { Form, Input, Button, Card, Space, Typography, Row, Col, Divider } from 'antd';
import { FileUpload, BatchFileUpload, useFileUpload, UPLOAD_CONFIGS } from '../index';

const { Title, Text } = Typography;

interface ProjectFormData {
  name: string;
  description: string;
  location: string;
  imageIds: string[];
  documentIds: string[];
  mediaIds: string[];
}

const MultipleFileUploadForm: React.FC = () => {
  const [form] = Form.useForm<ProjectFormData>();

  // Hook for property images (multiple images)
  const {
    files: imageFiles,
    addFiles: addImageFiles,
    removeFile: removeImageFile,
    getFileIds: getImageIds,
    clearFiles: clearImageFiles,
  } = useFileUpload({
    maxCount: 10,
    onChange: (files) => {
      form.setFieldValue('imageIds', files.map(f => f.id));
    }
  });

  // Hook for documents (multiple PDFs/docs)
  const {
    files: documentFiles,
    addFiles: addDocumentFiles,
    removeFile: removeDocumentFile,
    getFileIds: getDocumentIds,
    clearFiles: clearDocumentFiles,
  } = useFileUpload({
    maxCount: 5,
    onChange: (files) => {
      form.setFieldValue('documentIds', files.map(f => f.id));
    }
  });

  // Hook for media files (batch upload)
  const {
    files: mediaFiles,
    addFiles: addMediaFiles,
    removeFile: removeMediaFile,
    getFileIds: getMediaIds,
    clearFiles: clearMediaFiles,
  } = useFileUpload({
    maxCount: 20,
    onChange: (files) => {
      form.setFieldValue('mediaIds', files.map(f => f.id));
    }
  });

  const onFinish = (values: ProjectFormData) => {
    const formData = {
      ...values,
      imageIds: getImageIds(),
      documentIds: getDocumentIds(),
      mediaIds: getMediaIds(),
    };

    console.log('Form submitted with data:', formData);
    console.log('Total files uploaded:', {
      images: imageFiles.length,
      documents: documentFiles.length,
      media: mediaFiles.length,
    });
    
    // Here you would send the data to your API
    // The file ID arrays can be used to reference the uploaded files
  };

  const handleReset = () => {
    form.resetFields();
    clearImageFiles();
    clearDocumentFiles();
    clearMediaFiles();
  };

  return (
    <Card title="Project Form - Multiple File Uploads" style={{ maxWidth: 1000, margin: '0 auto' }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          name: '',
          description: '',
          location: '',
          imageIds: [],
          documentIds: [],
          mediaIds: [],
        }}
      >
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              label="Project Name"
              name="name"
              rules={[{ required: true, message: 'Please enter project name' }]}
            >
              <Input placeholder="Enter project name" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              label="Location"
              name="location"
              rules={[{ required: true, message: 'Please enter location' }]}
            >
              <Input placeholder="Enter project location" />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Text strong>Files: {imageFiles.length + documentFiles.length + mediaFiles.length} total</Text>
          </Col>
        </Row>

        <Form.Item
          label="Description"
          name="description"
          rules={[{ required: true, message: 'Please enter description' }]}
        >
          <Input.TextArea rows={3} placeholder="Enter project description" />
        </Form.Item>

        <Divider>File Uploads</Divider>

        {/* Property Images - Multiple Upload with Picture Cards */}
        <Form.Item label="Property Images">
          <FileUpload
            uploadUrl="/api/project/images"
            uploadType="picture-card"
            accept="image/*"
            maxCount={10}
            maxSize={5}
            onUploadSuccess={addImageFiles}
            onRemove={(file) => removeImageFile(file.id)}
            defaultFileList={imageFiles}
            buttonText="Add Image"
          />
          <Text type="secondary">
            Upload up to 10 property images (JPEG, PNG, WebP - max 5MB each)
          </Text>
          <br />
          <Text type="secondary">
            Uploaded: {imageFiles.length}/10 images
          </Text>
        </Form.Item>

        {/* Documents - Multiple Upload with Button */}
        <Form.Item label="Project Documents">
          <FileUpload
            uploadUrl="/api/project/documents"
            uploadType="dragger"
            accept=".pdf,.doc,.docx,.xls,.xlsx"
            maxCount={5}
            maxSize={10}
            onUploadSuccess={addDocumentFiles}
            onRemove={(file) => removeDocumentFile(file.id)}
            defaultFileList={documentFiles}
            buttonText="Upload Documents"
            description="Click or drag documents here to upload"
          />
          <Text type="secondary">
            Upload contracts, plans, reports (PDF, DOC, XLS - max 10MB each)
          </Text>
          <br />
          <Text type="secondary">
            Uploaded: {documentFiles.length}/5 documents
          </Text>
        </Form.Item>

        {/* Media Files - Batch Upload */}
        <Form.Item label="Media Files (Batch Upload)">
          <BatchFileUpload
            uploadUrl="/api/project/media"
            maxCount={20}
            accept="image/*,video/*"
            maxSize={20}
            concurrent={true}
            maxConcurrent={3}
            onBatchComplete={(results) => {
              console.log('Batch upload completed:', results);
              if (results.success.length > 0) {
                addMediaFiles(results.success);
              }
            }}
            onFileSuccess={(file) => {
              console.log('Individual file uploaded:', file);
            }}
            onFileError={(file, error) => {
              console.error('File upload failed:', file.name, error);
            }}
          />
          <Text type="secondary">
            Batch upload images and videos (max 20MB each, up to 20 files)
          </Text>
          <br />
          <Text type="secondary">
            Uploaded: {mediaFiles.length}/20 media files
          </Text>
        </Form.Item>

        {/* Hidden form fields to store file ID arrays */}
        <Form.Item name="imageIds" hidden>
          <Input />
        </Form.Item>
        <Form.Item name="documentIds" hidden>
          <Input />
        </Form.Item>
        <Form.Item name="mediaIds" hidden>
          <Input />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button 
              type="primary" 
              htmlType="submit"
              disabled={imageFiles.length === 0} // Require at least one image
            >
              Submit Project
            </Button>
            <Button onClick={handleReset}>
              Reset Form
            </Button>
          </Space>
        </Form.Item>

        {/* File Summary */}
        <Card title="Upload Summary" size="small" style={{ marginTop: 16 }}>
          <Row gutter={16}>
            <Col span={8}>
              <Card size="small">
                <Text strong>Images ({imageFiles.length}/10)</Text>
                <br />
                {imageFiles.map(file => (
                  <Text key={file.id} type="secondary" style={{ display: 'block', fontSize: '12px' }}>
                    {file.filename}
                  </Text>
                ))}
              </Card>
            </Col>
            <Col span={8}>
              <Card size="small">
                <Text strong>Documents ({documentFiles.length}/5)</Text>
                <br />
                {documentFiles.map(file => (
                  <Text key={file.id} type="secondary" style={{ display: 'block', fontSize: '12px' }}>
                    {file.filename}
                  </Text>
                ))}
              </Card>
            </Col>
            <Col span={8}>
              <Card size="small">
                <Text strong>Media ({mediaFiles.length}/20)</Text>
                <br />
                {mediaFiles.map(file => (
                  <Text key={file.id} type="secondary" style={{ display: 'block', fontSize: '12px' }}>
                    {file.filename}
                  </Text>
                ))}
              </Card>
            </Col>
          </Row>
        </Card>

        {/* Debug Info */}
        <Card title="Form Data Preview" size="small" style={{ marginTop: 16, backgroundColor: '#f5f5f5' }}>
          <Text code style={{ fontSize: '12px' }}>
            {JSON.stringify({
              imageIds: getImageIds(),
              documentIds: getDocumentIds(),
              mediaIds: getMediaIds(),
            }, null, 2)}
          </Text>
        </Card>
      </Form>
    </Card>
  );
};

export default MultipleFileUploadForm;

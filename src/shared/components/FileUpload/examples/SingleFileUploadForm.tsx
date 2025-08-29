import React from 'react';
import { Form, Input, Button, Card, Space, Typography, Row, Col } from 'antd';
import { FileUpload, useFileUpload, UPLOAD_CONFIGS } from '../index';

const { Title, Text } = Typography;

interface PropertyFormData {
  title: string;
  description: string;
  price: number;
  avatarId?: string;
  documentId?: string;
}

const SingleFileUploadForm: React.FC = () => {
  const [form] = Form.useForm<PropertyFormData>();

  // Hook for avatar upload (single image)
  const {
    files: avatarFiles,
    addFiles: addAvatarFiles,
    removeFile: removeAvatarFile,
    getFileIds: getAvatarIds,
    clearFiles: clearAvatarFiles,
  } = useFileUpload({
    maxCount: 1,
    onChange: (files) => {
      // Update form field when files change
      const avatarId = files.length > 0 ? files[0].id : undefined;
      form.setFieldValue('avatarId', avatarId);
    }
  });

  // Hook for document upload (single PDF)
  const {
    files: documentFiles,
    addFiles: addDocumentFiles,
    removeFile: removeDocumentFile,
    getFileIds: getDocumentIds,
  } = useFileUpload({
    maxCount: 1,
    onChange: (files) => {
      const documentId = files.length > 0 ? files[0].id : undefined;
      form.setFieldValue('documentId', documentId);
    }
  });

  const onFinish = (values: PropertyFormData) => {
    const formData = {
      ...values,
      avatarId: getAvatarIds()[0], // Get the single avatar ID
      documentId: getDocumentIds()[0], // Get the single document ID
    };

    console.log('Form submitted with data:', formData);
    
    // Here you would typically send the data to your API
    // The file IDs can be used to reference the uploaded files
  };

  const handleReset = () => {
    form.resetFields();
    clearAvatarFiles();
  };

  return (
    <Card title="Property Form - Single File Uploads" style={{ maxWidth: 800, margin: '0 auto' }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          title: '',
          description: '',
          price: 0,
        }}
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Property Title"
              name="title"
              rules={[{ required: true, message: 'Please enter property title' }]}
            >
              <Input placeholder="Enter property title" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Price"
              name="price"
              rules={[{ required: true, message: 'Please enter price' }]}
            >
              <Input type="number" placeholder="Enter price" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          label="Description"
          name="description"
          rules={[{ required: true, message: 'Please enter description' }]}
        >
          <Input.TextArea rows={4} placeholder="Enter property description" />
        </Form.Item>

        {/* Avatar Upload - Single Image */}
        <Form.Item label="Property Avatar">
          <FileUpload
            uploadUrl="/api/property/avatar"
            uploadType="picture-card"
            accept="image/*"
            maxCount={1}
            maxSize={UPLOAD_CONFIGS.AVATAR.maxSize / (1024 * 1024)} // Convert to MB
            onUploadSuccess={addAvatarFiles}
            onRemove={(file) => removeAvatarFile(file.id)}
            defaultFileList={avatarFiles}
            buttonText="Upload Avatar"
          />
          <Text type="secondary">Upload a single image as property avatar (max 2MB)</Text>
        </Form.Item>

        {/* Document Upload - Single PDF */}
        <Form.Item label="Property Document">
          <FileUpload
            uploadUrl="/api/property/document"
            uploadType="button"
            accept=".pdf,.doc,.docx"
            maxCount={1}
            maxSize={10}
            onUploadSuccess={addDocumentFiles}
            onRemove={(file) => removeDocumentFile(file.id)}
            defaultFileList={documentFiles}
            buttonText="Upload Document"
            description="Upload property contract or legal document"
          />
          <Text type="secondary">Upload a single document (PDF, DOC, DOCX - max 10MB)</Text>
        </Form.Item>

        {/* Hidden form fields to store file IDs */}
        <Form.Item name="avatarId" hidden>
          <Input />
        </Form.Item>
        <Form.Item name="documentId" hidden>
          <Input />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit">
              Submit Property
            </Button>
            <Button onClick={handleReset}>
              Reset Form
            </Button>
          </Space>
        </Form.Item>

        {/* Debug Info */}
        <Card title="Debug Info" size="small" style={{ marginTop: 16, backgroundColor: '#f5f5f5' }}>
          <Text code>Avatar Files: {JSON.stringify(avatarFiles, null, 2)}</Text>
          <br />
          <Text code>Document Files: {JSON.stringify(documentFiles, null, 2)}</Text>
          <br />
          <Text code>Avatar ID: {getAvatarIds()[0] || 'None'}</Text>
          <br />
          <Text code>Document ID: {getDocumentIds()[0] || 'None'}</Text>
        </Card>
      </Form>
    </Card>
  );
};

export default SingleFileUploadForm;

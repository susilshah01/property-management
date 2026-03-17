import React, { useState } from 'react';
import { 
  Card, 
  Form, 
  Input, 
  Select, 
  Button, 
  Row, 
  Col, 
  Upload, 
  Checkbox, 
  Typography,
  Space,
  Divider
} from 'antd';
import { UploadOutlined, PlusOutlined } from '@ant-design/icons';
import type { UploadFile } from 'antd/es/upload/interface';

const { TextArea } = Input;
const { Option } = Select;
const { Title, Text } = Typography;

const AddProject = () => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const handleSubmit = (values: any) => {
    console.log('Form values:', values);
  };

  const amenities = [
    'Children park', 'Swimming pool', 'Parking', 'Gym',
    'Mosque', 'Playground', 'Community center', 'Jogging track',
    'Security', 'Garden', 'Laundry', 'Concierge',
    'Guest area', 'Covered parking', 'Valet parking', 'Spa',
    'Business center', 'Balcony', 'Terrace', 'Maid room',
    'Study room', 'Storage room', 'Barbecue area', 'Pet-friendly',
    'Furnished', 'Semi-furnished', 'Unfurnished', 'Central A/C',
    'Built-in wardrobes', 'Walk-in closet', 'Built-in kitchen appliances',
    'Maids room', 'Drivers room', 'Private garden', 'Private pool',
    'Jacuzzi', 'Steam room', 'Sauna room', 'Private gym',
    'Private beach', 'Beach access', 'Marina', 'Golf course',
    'Tennis court', 'Squash court', 'Basketball court', 'Football pitch',
    'Cricket pitch', 'Volleyball court', 'Badminton court', 'Table tennis',
    'Billiards', 'Library', 'Business lounge', 'Conference room',
    'Meeting room', 'Co-working space', 'Kids play area', 'Day care center',
    'Nursery', 'School', 'Hospital', 'Clinic',
    'Pharmacy', 'Supermarket', 'Shopping mall', 'Restaurant',
    'Cafe', 'Bank', 'ATM', 'Post office'
  ];

  return (
    <div style={{ 
      padding: '24px', 
      background: 'white',
      minHeight: 'calc(100vh - 64px)'
    }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        style={{ maxWidth: '1200px', margin: '0 auto' }}
      >
        {/* Developer Details Section */}
        <Card 
          style={{ 
            marginBottom: '24px', 
            borderRadius: '16px',
            boxShadow: '0px 0px 14px 0px #0000000A'
          }}
        >
          <div style={{
            background: '#8B5CF6',
            margin: '-24px -24px 24px -24px',
            padding: '16px 24px',
            borderRadius: '16px 16px 0 0',
            color: 'white'
          }}>
            <Title level={5} style={{ color: 'white', margin: 0, fontWeight: 600 }}>
              01. Developer Details
            </Title>
          </div>

          <Row gutter={[24, 16]}>
            <Col span={12}>
              <Form.Item
                name="developerName"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Developer Name</Text>}
                rules={[{ required: true, message: 'Please enter developer name' }]}
              >
                <Input placeholder="Developer Name" size="large" style={{ fontSize: '14px' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="orn"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>ORN</Text>}
              >
                <Input placeholder="ORN" size="large" style={{ fontSize: '14px' }} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="developerDescription"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Developer Description</Text>}
                rules={[{ required: true, message: 'Please enter developer description' }]}
              >
                <TextArea 
                  placeholder="Developer Description" 
                  rows={4}
                  size="large"
                  style={{ fontSize: '14px' }}
                />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* Project Information Section */}
        <Card 
          style={{ 
            marginBottom: '24px', 
            borderRadius: '16px',
            boxShadow: '0px 0px 14px 0px #0000000A'
          }}
        >
          <div style={{
            background: '#8B5CF6',
            margin: '-24px -24px 24px -24px',
            padding: '16px 24px',
            borderRadius: '16px 16px 0 0',
            color: 'white'
          }}>
            <Title level={5} style={{ color: 'white', margin: 0, fontWeight: 600 }}>
              02. Project Information
            </Title>
          </div>

          <Row gutter={[24, 16]}>
            <Col span={12}>
              <Form.Item
                name="projectName"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Project Name</Text>}
                rules={[{ required: true, message: 'Please enter project name' }]}
              >
                <Input placeholder="Project Name" size="large" style={{ fontSize: '14px' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="location"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Location</Text>}
                rules={[{ required: true, message: 'Please select location' }]}
              >
                <Select placeholder="Select Location" size="large" style={{ fontSize: '14px' }}>
                  <Option value="dubai">Dubai</Option>
                  <Option value="abu-dhabi">Abu Dhabi</Option>
                  <Option value="sharjah">Sharjah</Option>
                  <Option value="ajman">Ajman</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="subLocation"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Sub Location</Text>}
              >
                <Input placeholder="Sub Location" size="large" style={{ fontSize: '14px' }} />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="propertyType"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Property Type</Text>}
                rules={[{ required: true, message: 'Please select property type' }]}
              >
                <Select placeholder="Select Property Type" size="large" style={{ fontSize: '14px' }}>
                  <Option value="apartment">Apartment</Option>
                  <Option value="villa">Villa</Option>
                  <Option value="townhouse">Townhouse</Option>
                  <Option value="penthouse">Penthouse</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="bedType"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Bed Type</Text>}
              >
                <Select placeholder="Select Bed Type" size="large" style={{ fontSize: '14px' }}>
                  <Option value="studio">Studio</Option>
                  <Option value="1br">1 Bedroom</Option>
                  <Option value="2br">2 Bedroom</Option>
                  <Option value="3br">3 Bedroom</Option>
                  <Option value="4br">4+ Bedroom</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="completionStatus"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Completion Status</Text>}
              >
                <Select placeholder="Select Status" size="large" style={{ fontSize: '14px' }}>
                  <Option value="ready">Ready</Option>
                  <Option value="off-plan">Off Plan</Option>
                  <Option value="under-construction">Under Construction</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="handoverDate"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Handover Date</Text>}
              >
                <Input placeholder="Handover Date" size="large" style={{ fontSize: '14px' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="price"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Price</Text>}
              >
                <Input placeholder="Price" size="large" style={{ fontSize: '14px' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="priceMin"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Price (Min)</Text>}
              >
                <Input placeholder="Min Price" size="large" style={{ fontSize: '14px' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="priceMax"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Price (Max)</Text>}
              >
                <Input placeholder="Max Price" size="large" style={{ fontSize: '14px' }} />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="otherInformation"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Other Information</Text>}
              >
                <TextArea 
                  placeholder="Other Information" 
                  rows={3}
                  size="large"
                  style={{ fontSize: '14px' }}
                />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* Unit Information Section */}
        <Card 
          style={{ 
            marginBottom: '24px', 
            borderRadius: '16px',
            boxShadow: '0px 0px 14px 0px #0000000A'
          }}
        >
          <div style={{
            background: '#8B5CF6',
            margin: '-24px -24px 24px -24px',
            padding: '16px 24px',
            borderRadius: '16px 16px 0 0',
            color: 'white'
          }}>
            <Title level={5} style={{ color: 'white', margin: 0, fontWeight: 600 }}>
              03. Unit Information
            </Title>
          </div>

          <Row gutter={[24, 16]}>
            <Col span={8}>
              <Form.Item
                name="unitType"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Unit Type</Text>}
              >
                <Select placeholder="Select Unit Type" size="large" style={{ fontSize: '14px' }}>
                  <Option value="studio">Studio</Option>
                  <Option value="1br">1 Bedroom</Option>
                  <Option value="2br">2 Bedroom</Option>
                  <Option value="3br">3 Bedroom</Option>
                  <Option value="4br">4+ Bedroom</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="unitSize"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Unit Size (sq ft)</Text>}
              >
                <Input placeholder="Unit Size" size="large" style={{ fontSize: '14px' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="unitPrice"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Unit Price</Text>}
              >
                <Input placeholder="Unit Price" size="large" style={{ fontSize: '14px' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="bathrooms"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Bathrooms</Text>}
              >
                <Select placeholder="Select Bathrooms" size="large" style={{ fontSize: '14px' }}>
                  <Option value="1">1</Option>
                  <Option value="2">2</Option>
                  <Option value="3">3</Option>
                  <Option value="4">4+</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="balcony"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Balcony</Text>}
              >
                <Select placeholder="Select Balcony" size="large" style={{ fontSize: '14px' }}>
                  <Option value="yes">Yes</Option>
                  <Option value="no">No</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="parking"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Parking</Text>}
              >
                <Select placeholder="Select Parking" size="large">
                  <Option value="1">1 Space</Option>
                  <Option value="2">2 Spaces</Option>
                  <Option value="none">No Parking</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* Amenities Section */}
        <Card 
          style={{ 
            marginBottom: '24px', 
            borderRadius: '16px',
            boxShadow: '0px 0px 14px 0px #0000000A'
          }}
        >
          <div style={{
            background: '#8B5CF6',
            margin: '-24px -24px 24px -24px',
            padding: '16px 24px',
            borderRadius: '16px 16px 0 0',
            color: 'white'
          }}>
            <Title level={5} style={{ color: 'white', margin: 0, fontWeight: 600 }}>
              04. Amenities
            </Title>
          </div>

          <Form.Item name="amenities">
            <Checkbox.Group style={{ width: '100%' }}>
              <Row gutter={[16, 16]}>
                {amenities.map((amenity, index) => (
                  <Col span={6} key={index}>
                    <Checkbox value={amenity}>
                      <Text>{amenity}</Text>
                    </Checkbox>
                  </Col>
                ))}
              </Row>
            </Checkbox.Group>
          </Form.Item>
        </Card>

        {/* Documents Section */}
        <Card 
          style={{ 
            marginBottom: '24px', 
            borderRadius: '16px',
            boxShadow: '0px 0px 14px 0px #0000000A'
          }}
        >
          <div style={{
            background: '#8B5CF6',
            margin: '-24px -24px 24px -24px',
            padding: '16px 24px',
            borderRadius: '16px 16px 0 0',
            color: 'white'
          }}>
            <Title level={5} style={{ color: 'white', margin: 0, fontWeight: 600 }}>
              05. Documents
            </Title>
          </div>

          <Row gutter={[24, 16]}>
            <Col span={12}>
              <Form.Item
                name="logo"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Logo</Text>}
              >
                <Upload
                  listType="picture-card"
                  beforeUpload={() => false}
                >
                  <div>
                    <PlusOutlined />
                    <div style={{ marginTop: 8 }}>Upload</div>
                  </div>
                </Upload>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="brochure"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Brochure</Text>}
              >
                <Upload
                  beforeUpload={() => false}
                >
                  <Button icon={<UploadOutlined />} size="large">
                    Choose file from device
                  </Button>
                </Upload>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="floorPlan"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Floor Plan</Text>}
              >
                <Upload
                  beforeUpload={() => false}
                >
                  <Button icon={<UploadOutlined />} size="large">
                    Choose file from device
                  </Button>
                </Upload>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="paymentPlan"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Payment Plan</Text>}
              >
                <Upload
                  beforeUpload={() => false}
                >
                  <Button icon={<UploadOutlined />} size="large">
                    Choose file from device
                  </Button>
                </Upload>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="projectImages"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Project Images</Text>}
              >
                <Upload
                  multiple
                  listType="picture-card"
                  beforeUpload={() => false}
                >
                  <div>
                    <PlusOutlined />
                    <div style={{ marginTop: 8 }}>Upload Images</div>
                  </div>
                </Upload>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="videoUrl"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Video URL</Text>}
              >
                <Input placeholder="Video URL" size="large" />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                name="propertyDescription"
                label={<Text style={{ fontWeight: 400, fontSize: '14px' }}>Property Description</Text>}
              >
                <TextArea 
                  placeholder="Property Description" 
                  rows={4}
                  size="large"
                />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* Submit Button */}
        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <Button 
            type="primary" 
            htmlType="submit" 
            size="large"
            style={{
              background: '#8B5CF6',
              borderColor: '#8B5CF6',
              padding: '12px 48px',
              height: 'auto',
              fontSize: '16px',
              fontWeight: '600'
            }}
          >
            Create Project
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default AddProject;










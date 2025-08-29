import { useState } from 'react';
import { Card, Table, Tag, Button, Pagination, Select, Row, Col, Typography, Avatar, Drawer, Form, Input, Space } from 'antd';

const projectsData = [
  {
    id: 1,
    image: '/modern-apartment-building.png',
    name: 'Azure Heights',
    location: 'Damac Hills',
    type: 'Apartment',
    handoverDate: 'June 2027',
    views: 5854,
    leads: 504,
  },
  {
    id: 2,
    image: '/luxury-residential-complex.png',
    name: 'Palm Vista Residencies',
    location: 'Palm Jumeirah',
    type: 'Apartment',
    handoverDate: 'April 2028',
    views: 6408,
    leads: 791,
  },
  {
    id: 3,
    image: '/villa-development.png',
    name: 'Crescent Horizon',
    location: 'Deira',
    type: 'Villa',
    handoverDate: 'June 2027',
    views: 5854,
    leads: 1084,
  },
  {
    id: 4,
    image: '/marina-towers.png',
    name: 'Marina Edge Towers',
    location: 'Emirates Hills',
    type: 'Villa',
    handoverDate: 'April 2028',
    views: 781,
    leads: 405,
  },
  {
    id: 5,
    image: '/sterling-gate.png',
    name: 'The Sterling Gate',
    location: 'Sheikh Zayed Road',
    type: 'Villa',
    handoverDate: 'June 2027',
    views: 4057,
    leads: 807,
  },
];

const columns = [
  {
    title: 'Image',
    dataIndex: 'image',
    key: 'image',
    render: (img: string, record: any) => (
      <Avatar
        shape="square"
        size={48}
        src={img}
        alt={record.name}
        style={{ background: '#f3f4f6' }}
      />
    ),
    width: 80,
  },
  {
    title: 'Project Name',
    dataIndex: 'name',
    key: 'name',
    render: (text: string) => <Typography.Text strong>{text}</Typography.Text>,
  },
  {
    title: 'Location',
    dataIndex: 'location',
    key: 'location',
    render: (text: string) => <Typography.Text>{text}</Typography.Text>,
  },
  {
    title: 'Project Type',
    dataIndex: 'type',
    key: 'type',
    render: (type: string) => <Tag color={type === 'Apartment' ? 'blue' : 'green'}>{type}</Tag>,
  },
  {
    title: 'Handover Date',
    dataIndex: 'handoverDate',
    key: 'handoverDate',
    render: (date: string) => <Typography.Text>{date}</Typography.Text>,
  },
  {
    title: 'Project Views',
    dataIndex: 'views',
    key: 'views',
    render: (views: number) => <Typography.Text>{views.toLocaleString()}</Typography.Text>,
  },
  {
    title: 'Leads',
    dataIndex: 'leads',
    key: 'leads',
    render: (leads: number) => <Typography.Text>{leads}</Typography.Text>,
  },
];

export const ProjectsContent = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [form] = Form.useForm();
  const totalPages = 12;
  const totalEntries = 65;

  const handleFilterSubmit = (values: any) => {
    console.log('Filter values:', values);
    setFilterDrawerOpen(false);
  };

  const handleFilterReset = () => {
    form.resetFields();
    setFilterDrawerOpen(false);
  };

  return (
    <div style={{ padding: 24 }}>
      {/* Header */}
      <Row align="middle" justify="space-between" style={{ marginBottom: 24 }}>
        <Col>
          <Typography.Title level={4} style={{ margin: 0, color: '#111827' }}>
            All Projects
          </Typography.Title>
        </Col>
        <Col>
          <Row gutter={16} align="middle">
            <Col>
              <Button
                type="default"
                onClick={() => setFilterDrawerOpen(true)}
                style={{
                  background: '#fff',
                  borderColor: '#e5e7eb',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: 18, marginRight: 6 }}
                >
                  filter_alt
                </span>
                Filters
              </Button>
            </Col>
            <Col>
              <span style={{ marginRight: 8, color: '#6b7280', fontSize: 14 }}>Sort by:</span>
              <Select defaultValue="newest" style={{ width: 160 }}>
                <Select.Option value="newest">Newest Projects</Select.Option>
                <Select.Option value="oldest">Oldest Projects</Select.Option>
                <Select.Option value="name">Project Name</Select.Option>
                <Select.Option value="location">Location</Select.Option>
              </Select>
            </Col>
          </Row>
        </Col>
      </Row>

      {/* Projects Table */}
      <Card style={{ borderRadius: 12, boxShadow: '0 2px 8px #f0f1f2', marginBottom: 24 }}>
        <Table
          columns={columns}
          dataSource={projectsData}
          pagination={false}
          rowKey="id"
          style={{ background: '#fff', borderRadius: 12 }}
        />
      </Card>

      {/* Pagination */}
      <Row align="middle" justify="space-between">
        <Col>
          <Typography.Text style={{ color: '#6b7280' }}>
            Showing 1 to 5 of {totalEntries} entities
          </Typography.Text>
        </Col>
        <Col>
          <Pagination
            current={currentPage}
            total={totalEntries}
            pageSize={5}
            showSizeChanger={false}
            onChange={setCurrentPage}
            itemRender={(page, type, originalElement) => {
              if (type === 'prev') {
                return (
                  <Button type="default" style={{ marginRight: 8 }}>
                    &lt; Previous
                  </Button>
                );
              }
              if (type === 'next') {
                return (
                  <Button type="default" style={{ marginLeft: 8 }}>
                    Next &gt;
                  </Button>
                );
              }
              return originalElement;
            }}
          />
        </Col>
      </Row>

      {/* Filter Drawer */}
      <Drawer
        title="Filters"
        placement="right"
        onClose={() => setFilterDrawerOpen(false)}
        open={filterDrawerOpen}
        width={400}
        bodyStyle={{ padding: '24px' }}
        headerStyle={{ 
          borderBottom: '1px solid #f0f0f0',
          paddingBottom: '16px'
        }}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFilterSubmit}
          style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
        >
          <div style={{ flex: 1 }}>
            {/* Property Type */}
            <Form.Item
              name="propertyType"
              label={<Typography.Text strong>Property Type</Typography.Text>}
              style={{ marginBottom: '20px' }}
            >
              <Select 
                placeholder="-- Select Property Type --" 
                size="large"
                style={{ width: '100%' }}
              >
                <Select.Option value="apartment">Apartment</Select.Option>
                <Select.Option value="villa">Villa</Select.Option>
                <Select.Option value="townhouse">Townhouse</Select.Option>
                <Select.Option value="penthouse">Penthouse</Select.Option>
              </Select>
            </Form.Item>

            {/* Status */}
            <Form.Item
              name="status"
              label={<Typography.Text strong>Status</Typography.Text>}
              style={{ marginBottom: '20px' }}
            >
              <Select 
                placeholder="-- Select Property Status --" 
                size="large"
                style={{ width: '100%' }}
              >
                <Select.Option value="ready">Ready</Select.Option>
                <Select.Option value="off-plan">Off Plan</Select.Option>
                <Select.Option value="under-construction">Under Construction</Select.Option>
              </Select>
            </Form.Item>

            {/* Location */}
            <Form.Item
              name="location"
              label={<Typography.Text strong>Location</Typography.Text>}
              style={{ marginBottom: '20px' }}
            >
              <Input 
                placeholder="Enter the property location" 
                size="large"
                style={{ width: '100%' }}
              />
            </Form.Item>

            {/* Handover Date */}
            <Form.Item
              name="handoverDate"
              label={<Typography.Text strong>Handover Date</Typography.Text>}
              style={{ marginBottom: '20px' }}
            >
              <Select 
                placeholder="-- Select Handover Date --" 
                size="large"
                style={{ width: '100%' }}
              >
                <Select.Option value="2024">2024</Select.Option>
                <Select.Option value="2025">2025</Select.Option>
                <Select.Option value="2026">2026</Select.Option>
                <Select.Option value="2027">2027</Select.Option>
                <Select.Option value="2028">2028</Select.Option>
              </Select>
            </Form.Item>

            {/* Price per Sq Ft Range */}
            <Form.Item
              label={<Typography.Text strong>Price per Sq Ft Range</Typography.Text>}
              style={{ marginBottom: '20px' }}
            >
              <Row gutter={12}>
                <Col span={12}>
                  <Form.Item name="priceMin" noStyle>
                    <Input 
                      placeholder="Min" 
                      size="large"
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="priceMax" noStyle>
                    <Input 
                      placeholder="Max" 
                      size="large"
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Form.Item>

            {/* Unit Size Range */}
            <Form.Item
              label={<Typography.Text strong>Unit Size Range</Typography.Text>}
              style={{ marginBottom: '20px' }}
            >
              <Row gutter={12}>
                <Col span={12}>
                  <Form.Item name="unitSizeMin" noStyle>
                    <Input 
                      placeholder="Min" 
                      size="large"
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="unitSizeMax" noStyle>
                    <Input 
                      placeholder="Max" 
                      size="large"
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Form.Item>

            {/* Furnishing */}
            <Form.Item
              name="furnishing"
              label={<Typography.Text strong>Furnishing</Typography.Text>}
              style={{ marginBottom: '20px' }}
            >
              <Select 
                placeholder="-- Select Furnishing Type --" 
                size="large"
                style={{ width: '100%' }}
              >
                <Select.Option value="furnished">Furnished</Select.Option>
                <Select.Option value="semi-furnished">Semi-Furnished</Select.Option>
                <Select.Option value="unfurnished">Unfurnished</Select.Option>
              </Select>
            </Form.Item>
          </div>

          {/* Action Buttons */}
          <div style={{ 
            borderTop: '1px solid #f0f0f0', 
            paddingTop: '20px',
            marginTop: '20px'
          }}>
            <Row gutter={12}>
              <Col span={12}>
                <Button 
                  type="primary" 
                  htmlType="submit"
                  size="large"
                  block
                  style={{
                    background: '#8B5CF6',
                    borderColor: '#8B5CF6',
                    fontWeight: '600'
                  }}
                >
                  Filter
                </Button>
              </Col>
              <Col span={12}>
                <Button 
                  type="default" 
                  onClick={handleFilterReset}
                  size="large"
                  block
                  style={{
                    borderColor: '#d1d5db',
                    color: '#6b7280'
                  }}
                >
                  Cancel
                </Button>
              </Col>
            </Row>
          </div>
        </Form>
      </Drawer>
    </div>
  );
};

export default ProjectsContent;

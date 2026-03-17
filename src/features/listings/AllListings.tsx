import React, { useState } from 'react';
import { 
  Table, 
  Input, 
  Select, 
  DatePicker, 
  Button, 
  Image, 
  Typography, 
  Space,
  Card,
  Pagination,
  Dropdown,
  Menu
} from 'antd';
import { SearchOutlined, MoreOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { MenuProps } from 'antd';

const { Title } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;

interface ListingData {
  key: string;
  image: string;
  propertyName: string;
  location: string;
  propertyType: string;
  developerName: string;
  dateListed: string;
  price: string;
}

const AllListings: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [selectedDeveloper, setSelectedDeveloper] = useState<string | undefined>(undefined);
  const [selectedPropertyType, setSelectedPropertyType] = useState<string | undefined>(undefined);
  const [selectedStatus, setSelectedStatus] = useState<string | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('newest');

  // Sample data based on the design
  const listingsData: ListingData[] = [
    {
      key: '1',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=80&h=60&fit=crop',
      propertyName: '1 BR Apartment for Sale',
      location: 'Damac Hills',
      propertyType: 'Apartment',
      developerName: 'UrbanNest Properties',
      dateListed: '2025-01-12',
      price: '$2,500,000'
    },
    {
      key: '2',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=80&h=60&fit=crop',
      propertyName: 'Villa for Sale',
      location: 'Emirates Hills',
      propertyType: 'Villa',
      developerName: 'Pearl Horizon Real Estate',
      dateListed: '2024-09-01',
      price: '$3,200,000'
    },
    {
      key: '3',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=80&h=60&fit=crop',
      propertyName: 'Villa for Sale',
      location: 'Deira',
      propertyType: 'Villa',
      developerName: 'Skyline Ventures',
      dateListed: '2025-01-28',
      price: '$5,800,000'
    },
    {
      key: '4',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=80&h=60&fit=crop',
      propertyName: '3 BR Apartment for Sale',
      location: 'Palm Jumeirah',
      propertyType: 'Apartment',
      developerName: 'FutureCity Developers',
      dateListed: '2025-04-17',
      price: '$3,750,000'
    },
    {
      key: '5',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=80&h=60&fit=crop',
      propertyName: '1 BR Apartment for Sale',
      location: 'Damac Hills',
      propertyType: 'Apartment',
      developerName: 'Pearl Horizon Real Estate',
      dateListed: '2025-01-12',
      price: '$2,100,000'
    },
    {
      key: '6',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=80&h=60&fit=crop',
      propertyName: 'Villa for Sale',
      location: 'Deira',
      propertyType: 'Villa',
      developerName: 'UrbanNest Properties',
      dateListed: '2025-01-28',
      price: '$5,200,000'
    },
    {
      key: '7',
      image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=80&h=60&fit=crop',
      propertyName: '3 BR Apartment for Sale',
      location: 'Palm Jumeirah',
      propertyType: 'Apartment',
      developerName: 'Elite Home Builders',
      dateListed: '2025-04-17',
      price: '$3,900,000'
    },
    {
      key: '8',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=80&h=60&fit=crop',
      propertyName: 'Villa for Sale',
      location: 'Emirates Hills',
      propertyType: 'Villa',
      developerName: 'Skyline Ventures',
      dateListed: '2024-09-01',
      price: '$3,400,000'
    },
    {
      key: '9',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=80&h=60&fit=crop',
      propertyName: '1 BR Apartment for Sale',
      location: 'Damac Hills',
      propertyType: 'Apartment',
      developerName: 'UrbanNest Properties',
      dateListed: '2025-01-12',
      price: '$2,300,000'
    },
    {
      key: '10',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=80&h=60&fit=crop',
      propertyName: '2 BR Apartment for Sale',
      location: 'Sheikh Zayed Road',
      propertyType: 'Studio',
      developerName: 'Elite Home Builders',
      dateListed: '2024-12-29',
      price: '$1,850,000'
    }
  ];

  const columns: ColumnsType<ListingData> = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      width: 80,
      render: (image: string) => (
        <Image
          src={image}
          alt="Property"
          width={60}
          height={45}
          style={{ borderRadius: '4px', objectFit: 'cover' }}
          preview={false}
        />
      ),
    },
    {
      title: 'Property Name',
      dataIndex: 'propertyName',
      key: 'propertyName',
      width: 200,
      render: (text: string) => (
        <span style={{ fontWeight: '500', color: '#374151' }}>{text}</span>
      ),
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
      width: 150,
    },
    {
      title: 'Property Type',
      dataIndex: 'propertyType',
      key: 'propertyType',
      width: 120,
    },
    {
      title: 'Developer Name',
      dataIndex: 'developerName',
      key: 'developerName',
      width: 180,
    },
    {
      title: 'Date Listed',
      dataIndex: 'dateListed',
      key: 'dateListed',
      width: 120,
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (price: string) => (
        <span style={{ fontWeight: '600', color: '#374151' }}>{price}</span>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 80,
      render: (_, record) => {
        const menuItems: MenuProps['items'] = [
          {
            key: 'view',
            label: 'View Listing',
            onClick: () => handleViewListing(record.key)
          },
          {
            key: 'delete',
            label: 'Delete Listing',
            onClick: () => handleDeleteListing(record.key),
            danger: true
          }
        ];

        return (
          <Dropdown
            menu={{ items: menuItems }}
            trigger={['click']}
            placement="bottomRight"
          >
            <Button
              type="text"
              icon={<MoreOutlined />}
              style={{
                border: 'none',
                boxShadow: 'none',
                color: '#6b7280'
              }}
            />
          </Dropdown>
        );
      },
    },
  ];

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  const handleDeveloperChange = (value: string) => {
    setSelectedDeveloper(value);
  };

  const handlePropertyTypeChange = (value: string) => {
    setSelectedPropertyType(value);
  };

  const handleStatusChange = (value: string) => {
    setSelectedStatus(value);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
  };

  const handleViewListing = (listingId: string) => {
    // Navigate to view listing page
    window.location.href = `/listings/${listingId}`;
  };

  const handleDeleteListing = (listingId: string) => {
    // Handle delete listing
    console.log('Delete listing:', listingId);
    // You can add confirmation modal here
  };

  return (
    <div style={{ padding: '24px', background: '#fff' }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '24px' 
      }}>
        <Title level={3} style={{ margin: 0, color: '#374151' }}>
          All Listings
        </Title>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px', color: '#6b7280' }}>Sort by:</span>
          <Select
            value={sortBy}
            onChange={handleSortChange}
            style={{ width: 120 }}
            size="small"
          >
            <Option value="newest">Newest</Option>
            <Option value="oldest">Oldest</Option>
            <Option value="price-high">Price High</Option>
            <Option value="price-low">Price Low</Option>
          </Select>
        </div>
      </div>

      {/* Filters */}
      <Card style={{ marginBottom: '24px' }}>
        <div style={{ 
          display: 'flex',
          flexWrap: 'wrap',
          gap: '16px',
          alignItems: 'end'
        }}>
          <div style={{ minWidth: '180px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontSize: '14px', 
              fontWeight: '500',
              color: '#374151'
            }}>
              Developer:
            </label>
            <Select
              placeholder="-- Select Developer --"
              style={{ width: '100%' }}
              value={selectedDeveloper}
              onChange={handleDeveloperChange}
              allowClear
            >
              <Option value="urbanNest">UrbanNest Properties</Option>
              <Option value="pearlHorizon">Pearl Horizon Real Estate</Option>
              <Option value="skylineVentures">Skyline Ventures</Option>
              <Option value="futureCity">FutureCity Developers</Option>
              <Option value="eliteHome">Elite Home Builders</Option>
            </Select>
          </div>

          <div style={{ minWidth: '160px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontSize: '14px', 
              fontWeight: '500',
              color: '#374151'
            }}>
              Property Type:
            </label>
            <Select
              placeholder="-- Select Property Type --"
              style={{ width: '100%' }}
              value={selectedPropertyType}
              onChange={handlePropertyTypeChange}
              allowClear
            >
              <Option value="apartment">Apartment</Option>
              <Option value="villa">Villa</Option>
              <Option value="studio">Studio</Option>
              <Option value="townhouse">Townhouse</Option>
            </Select>
          </div>

          <div style={{ minWidth: '120px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontSize: '14px', 
              fontWeight: '500',
              color: '#374151'
            }}>
              Status:
            </label>
            <Select
              placeholder="-- Select Status --"
              style={{ width: '100%' }}
              value={selectedStatus}
              onChange={handleStatusChange}
              allowClear
            >
              <Option value="active">Active</Option>
              <Option value="pending">Pending</Option>
              <Option value="sold">Sold</Option>
              <Option value="inactive">Inactive</Option>
            </Select>
          </div>

          <div style={{ minWidth: '140px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontSize: '14px', 
              fontWeight: '500',
              color: '#374151'
            }}>
              From:
            </label>
            <DatePicker 
              style={{ width: '100%' }}
              placeholder="MM/DD/YYYY"
              format="MM/DD/YYYY"
            />
          </div>

          <div style={{ minWidth: '140px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontSize: '14px', 
              fontWeight: '500',
              color: '#374151'
            }}>
              To:
            </label>
            <DatePicker 
              style={{ width: '100%' }}
              placeholder="MM/DD/YYYY"
              format="MM/DD/YYYY"
            />
          </div>

          <div style={{ display: 'flex', gap: '8px', minWidth: '320px', flex: '1' }}>
            <Input
              placeholder="Search anything..."
              prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
              value={searchText}
              onChange={(e) => handleSearch(e.target.value)}
              style={{ flex: 1 }}
            />
            <Button 
              type="primary" 
              style={{ 
                background: '#8b5cf6', 
                borderColor: '#8b5cf6',
                minWidth: '80px'
              }}
            >
              Search
            </Button>
          </div>
        </div>
      </Card>

      {/* Table */}
      <Card>
        <Table
          columns={columns}
          dataSource={listingsData}
          pagination={false}
          scroll={{ x: 'max-content' }}
          style={{ marginBottom: '24px' }}
        />

        {/* Pagination */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginTop: '16px'
        }}>
          <span style={{ fontSize: '14px', color: '#6b7280' }}>
            Showing 1 to 10 of 65 entries
          </span>
          <Pagination
            current={currentPage}
            total={65}
            pageSize={10}
            onChange={setCurrentPage}
            showSizeChanger={false}
            style={{ margin: 0 }}
          />
        </div>
      </Card>
    </div>
  );
};

export default AllListings;

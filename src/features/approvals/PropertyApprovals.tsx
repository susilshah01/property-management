import React, { useState, useEffect, useCallback } from 'react';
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
  Menu,
  Spin,
  Alert,
  Modal
} from 'antd';
import { SearchOutlined, MoreOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { MenuProps } from 'antd';
import { usePropertyApprovals } from '../../shared/hooks/usePropertyApprovals';
import { PropertyApproval, PropertyApprovalFilters } from '../../shared/api/types';
import { useNavigate } from 'react-router-dom';

const { Title } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;


const PropertyApprovals: React.FC = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');
  const [selectedDeveloper, setSelectedDeveloper] = useState<string | undefined>(undefined);
  const [selectedPropertyType, setSelectedPropertyType] = useState<string | undefined>(undefined);
  const [selectedStatus, setSelectedStatus] = useState<string | undefined>(undefined);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('newest');
  const [dateFrom, setDateFrom] = useState<string | undefined>(undefined);
  const [dateTo, setDateTo] = useState<string | undefined>(undefined);
  const [pageSize] = useState(10);

  // Build filters object
  const filters: PropertyApprovalFilters = {
    search: searchText || undefined,
    developerName: selectedDeveloper,
    propertyType: selectedPropertyType,
    status: selectedStatus,
    dateFrom,
    dateTo
  };

  // Build sort parameters
  const getSortParams = () => {
    switch (sortBy) {
      case 'oldest':
        return { sortBy: 'createdAt', sortOrder: 'asc' as const };
      case 'pending':
        return { sortBy: 'status', sortOrder: 'desc' as const };
      case 'approved':
        return { sortBy: 'status', sortOrder: 'asc' as const };
      default: // newest
        return { sortBy: 'createdAt', sortOrder: 'desc' as const };
    }
  };

  const {
    approvals,
    loading,
    error,
    total,
    totalPages,
    refetch,
    deleteApproval
  } = usePropertyApprovals({
    page: currentPage,
    limit: pageSize,
    filters,
    ...getSortParams()
  });


  const columns: ColumnsType<PropertyApproval> = [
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
      title: 'Date Submitted',
      dataIndex: 'dateSubmitted',
      key: 'dateSubmitted',
      width: 120,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        let color = '#6b7280';
        let backgroundColor = '#f3f4f6';
        
        if (status === 'approved') {
          color = '#166534';
          backgroundColor = '#dcfce7';
        } else if (status === 'rejected') {
          color = '#dc2626';
          backgroundColor = '#fef2f2';
        } else if (status === 'pending') {
          color = '#d97706';
          backgroundColor = '#fef3c7';
        }
        
        return (
          <span style={{ 
            color,
            backgroundColor,
            padding: '4px 12px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: '500'
          }}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
      },
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 80,
      render: (_, record) => {
        const menuItems: MenuProps['items'] = [
          {
            key: 'view',
            label: 'View Approval',
            onClick: () => handleViewApproval(record.id)
          },
          {
            key: 'delete',
            label: 'Delete Approval',
            onClick: () => handleDeleteApproval(record.id),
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

  const handleSearch = useCallback((value: string) => {
    setSearchText(value);
    setCurrentPage(1); // Reset to first page when searching
  }, []);

  const handleDeveloperChange = useCallback((value: string) => {
    setSelectedDeveloper(value);
    setCurrentPage(1);
  }, []);

  const handlePropertyTypeChange = useCallback((value: string) => {
    setSelectedPropertyType(value);
    setCurrentPage(1);
  }, []);

  const handleStatusChange = useCallback((value: string) => {
    setSelectedStatus(value);
    setCurrentPage(1);
  }, []);

  const handleSortChange = useCallback((value: string) => {
    setSortBy(value);
    setCurrentPage(1);
  }, []);

  const handleDateFromChange = useCallback((date: any, dateString: string | string[]) => {
    const dateStr = Array.isArray(dateString) ? dateString[0] : dateString;
    setDateFrom(dateStr || undefined);
    setCurrentPage(1);
  }, []);

  const handleDateToChange = useCallback((date: any, dateString: string | string[]) => {
    const dateStr = Array.isArray(dateString) ? dateString[0] : dateString;
    setDateTo(dateStr || undefined);
    setCurrentPage(1);
  }, []);

  const handleViewApproval = useCallback((approvalId: string) => {
    navigate(`/approvals/${approvalId}`);
  }, [navigate]);

  const handleDeleteApproval = useCallback((approvalId: string) => {
    Modal.confirm({
      title: 'Delete Property Approval',
      content: 'Are you sure you want to delete this property approval? This action cannot be undone.',
      icon: <ExclamationCircleOutlined />,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        await deleteApproval(approvalId);
      }
    });
  }, [deleteApproval]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handleSearchSubmit = useCallback(() => {
    // Trigger refetch when search button is clicked
    refetch();
  }, [refetch]);

  if (error) {
    return (
      <div style={{ padding: '24px' }}>
        <Alert
          message="Error Loading Property Approvals"
          description={error}
          type="error"
          showIcon
          action={
            <Button size="small" onClick={refetch}>
              Retry
            </Button>
          }
        />
      </div>
    );
  }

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
          Property Approvals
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
            <Option value="pending">Pending First</Option>
            <Option value="approved">Approved First</Option>
          </Select>
        </div>
      </div>

      {/* Filters */}
      <Card style={{ marginBottom: '24px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '16px',
          alignItems: 'end'
        }}>
          <div>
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

          <div>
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

          <div>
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
              <Option value="pending">Pending</Option>
              <Option value="approved">Approved</Option>
              <Option value="rejected">Rejected</Option>
            </Select>
          </div>

          <div>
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
              onChange={handleDateFromChange}
            />
          </div>

          <div>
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
              onChange={handleDateToChange}
            />
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <Input
              placeholder="Search anything..."
              prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
              value={searchText}
              onChange={(e) => handleSearch(e.target.value)}
              style={{ flex: 1, minWidth: '300px' }}
            />
            <Button 
              type="primary" 
              loading={loading}
              onClick={handleSearchSubmit}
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
     
          </span>
          <Pagination
            current={currentPage}
            total={total}
            pageSize={pageSize}
            onChange={handlePageChange}
            showSizeChanger={false}
            style={{ margin: 0 }}
            disabled={loading}
          />
        </div>
      </Card>
    </div>
  );
};

export default PropertyApprovals;

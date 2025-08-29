import React from 'react';
import { Image, Tag } from 'antd';
import { useNavigate } from 'react-router-dom';
import { 
  DataTable, 
  DataTableColumn, 
  DataTableAction,
  PageHeader,
  FilterPanel,
  FilterField 
} from '../../../shared/components/crud';
import { usePropertyApprovals } from '../hooks/usePropertyApprovals';
import { PropertyApproval, PropertyApprovalFilters } from '../../../shared/api/types';

export const PropertyApprovalsTable: React.FC = () => {
  const navigate = useNavigate();
  
  const {
    items: approvals,
    loading,
    error,
    total,
    currentPage,
    pageSize,
    setPage,
    setFilters,
    setSorting,
    remove,
    refetch
  } = usePropertyApprovals({
    initialParams: {
      page: 1,
      limit: 10,
      sortBy: 'createdAt',
      sortOrder: 'desc'
    }
  });

  // Table columns configuration
  const columns: DataTableColumn<PropertyApproval>[] = [
    {
      title: 'Image',
      dataIndex: 'mainImage',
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
      )
    },
    {
      title: 'Property Name',
      dataIndex: 'propertyName',
      key: 'propertyName',
      width: 200,
      render: (text: string) => (
        <span style={{ fontWeight: '500', color: '#374151' }}>{text}</span>
      )
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
      width: 150
    },
    {
      title: 'Property Type',
      dataIndex: 'propertyType',
      key: 'propertyType',
      width: 120,
      render: (type: string) => type.charAt(0).toUpperCase() + type.slice(1)
    },
    {
      title: 'Developer Name',
      dataIndex: 'developerName',
      key: 'developerName',
      width: 180
    },
    {
      title: 'Date Submitted',
      dataIndex: 'dateSubmitted',
      key: 'dateSubmitted',
      width: 120,
      render: (date: string) => new Date(date).toLocaleDateString()
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const colors = {
          approved: 'green',
          rejected: 'red',
          pending: 'orange'
        };
        
        return (
          <Tag color={colors[status as keyof typeof colors]}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Tag>
        );
      }
    }
  ];

  // Table actions configuration
  const actions: DataTableAction<PropertyApproval>[] = [
    {
      key: 'view',
      label: 'View Approval',
      onClick: (record) => navigate(`/approvals/${record.id}`)
    },
    {
      key: 'delete',
      label: 'Delete Approval',
      onClick: (record) => remove(record.id),
      danger: true,
      confirm: {
        title: 'Delete Property Approval',
        content: 'Are you sure you want to delete this property approval? This action cannot be undone.'
      }
    }
  ];

  // Filter fields configuration
  const filterFields: FilterField[] = [
    {
      key: 'developerName',
      label: 'Developer',
      type: 'select',
      placeholder: '-- Select Developer --',
      options: [
        { value: 'UrbanNest Properties', label: 'UrbanNest Properties' },
        { value: 'Pearl Horizon Real Estate', label: 'Pearl Horizon Real Estate' },
        { value: 'Skyline Ventures', label: 'Skyline Ventures' },
        { value: 'FutureCity Developers', label: 'FutureCity Developers' },
        { value: 'Elite Home Builders', label: 'Elite Home Builders' }
      ],
      onChange: (value) => setFilters({ developerName: value })
    },
    {
      key: 'propertyType',
      label: 'Property Type',
      type: 'select',
      placeholder: '-- Select Property Type --',
      options: [
        { value: 'apartment', label: 'Apartment' },
        { value: 'villa', label: 'Villa' },
        { value: 'studio', label: 'Studio' },
        { value: 'townhouse', label: 'Townhouse' }
      ],
      onChange: (value) => setFilters({ propertyType: value })
    },
    {
      key: 'status',
      label: 'Status',
      type: 'select',
      placeholder: '-- Select Status --',
      options: [
        { value: 'pending', label: 'Pending' },
        { value: 'approved', label: 'Approved' },
        { value: 'rejected', label: 'Rejected' }
      ],
      onChange: (value) => setFilters({ status: value })
    },
    {
      key: 'dateFrom',
      label: 'From',
      type: 'date',
      placeholder: 'MM/DD/YYYY',
      onChange: (value: any) => {
        // For DatePicker, value can be a Dayjs object or null
        const dateString = value ? value.format('YYYY-MM-DD') : undefined;
        setFilters({ dateFrom: dateString });
      }
    },
    {
      key: 'dateTo',
      label: 'To',
      type: 'date',
      placeholder: 'MM/DD/YYYY',
      onChange: (value: any) => {
        // For DatePicker, value can be a Dayjs object or null
        const dateString = value ? value.format('YYYY-MM-DD') : undefined;
        setFilters({ dateTo: dateString });
      }
    }
  ];

  const handleSearchTextChange = (value: string) => {
    setFilters({ search: value });
  };

  const handleSortChange = (value: string) => {
    switch (value) {
      case 'oldest':
        setSorting('createdAt', 'asc');
        break;
      case 'pending':
        setSorting('status', 'desc');
        break;
      case 'approved':
        setSorting('status', 'asc');
        break;
      default: // newest
        setSorting('createdAt', 'desc');
    }
  };

  return (
    <div style={{ padding: '24px', background: '#fff' }}>
      <PageHeader
        title="Property Approvals"
        sortOptions={{
          value: 'newest',
          options: [
            { value: 'newest', label: 'Newest' },
            { value: 'oldest', label: 'Oldest' },
            { value: 'pending', label: 'Pending First' },
            { value: 'approved', label: 'Approved First' }
          ],
          onChange: handleSortChange
        }}
      />

      <FilterPanel
        fields={filterFields}
        onSearch={refetch}
        loading={loading}
        onSearchTextChange={handleSearchTextChange}
      />

      <DataTable
        data={approvals}
        columns={columns}
        actions={actions}
        loading={loading}
        error={error}
        pagination={{
          current: currentPage,
          total,
          pageSize,
          onChange: setPage,
          disabled: loading
        }}
        onSort={setSorting}
        scroll={{ x: 'max-content' }}
      />
    </div>
  );
};

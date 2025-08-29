import React from 'react';
import { Image, Tag, Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { 
  DataTable, 
  DataTableColumn, 
  DataTableAction,
  PageHeader,
  FilterPanel,
  FilterField 
} from '../../../shared/components/crud';
import { useListings } from '../hooks/useListings';
import { Listing, ListingFilters } from '../../../shared/api/services/ListingsService';

export const ListingsTable: React.FC = () => {
  const navigate = useNavigate();
  
  const {
    items: listings,
    loading,
    error,
    total,
    currentPage,
    pageSize,
    setPage,
    setFilters,
    setSorting,
    remove,
    refetch,
    markAsSold,
    markAsRented,
    activate,
    deactivate
  } = useListings({
    initialParams: {
      page: 1,
      limit: 10,
      sortBy: 'createdAt',
      sortOrder: 'desc'
    }
  });

  // Format price display
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: 'AED',
      minimumFractionDigits: 0
    }).format(price);
  };

  // Table columns configuration
  const columns: DataTableColumn<Listing>[] = [
    {
      title: 'Image',
      dataIndex: 'images',
      key: 'image',
      width: 80,
      render: (images: string[]) => (
        <Image
          src={images[0] || 'https://via.placeholder.com/60x45'}
          alt="Property"
          width={60}
          height={45}
          style={{ borderRadius: '4px', objectFit: 'cover' }}
          preview={false}
        />
      )
    },
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      width: 250,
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
      title: 'Type',
      dataIndex: 'propertyType',
      key: 'propertyType',
      width: 100,
      render: (type: string) => type.charAt(0).toUpperCase() + type.slice(1)
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      width: 120,
      render: (price: number) => (
        <span style={{ fontWeight: '600', color: '#059669' }}>
          {formatPrice(price)}
        </span>
      )
    },
    {
      title: 'Beds/Baths',
      dataIndex: 'bedrooms',
      key: 'bedrooms',
      width: 100,
      render: (bedrooms: number, record: Listing) => (
        <span>{bedrooms}BR / {record.bathrooms}BA</span>
      )
    },
    {
      title: 'Area',
      dataIndex: 'area',
      key: 'area',
      width: 80,
      render: (area: number) => `${area} sq ft`
    },
    {
      title: 'Agent',
      dataIndex: 'agentName',
      key: 'agentName',
      width: 120
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const colors = {
          active: 'green',
          inactive: 'orange',
          sold: 'red',
          rented: 'blue'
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
  const actions: DataTableAction<Listing>[] = [
    {
      key: 'view',
      label: 'View Details',
      onClick: (record) => navigate(`/listings/${record.id}`)
    },
    {
      key: 'edit',
      label: 'Edit Listing',
      onClick: (record) => navigate(`/listings/${record.id}/edit`)
    },
    {
      key: 'sold',
      label: 'Mark as Sold',
      onClick: (record) => markAsSold(record.id),
      disabled: (record) => record.status === 'sold'
    },
    {
      key: 'rented',
      label: 'Mark as Rented',
      onClick: (record) => markAsRented(record.id),
      disabled: (record) => record.status === 'rented'
    },
    {
      key: 'activate',
      label: 'Activate',
      onClick: (record) => activate(record.id),
      disabled: (record) => record.status === 'active'
    },
    {
      key: 'deactivate',
      label: 'Deactivate',
      onClick: (record) => deactivate(record.id),
      disabled: (record) => record.status === 'inactive'
    },
    {
      key: 'delete',
      label: 'Delete Listing',
      onClick: (record) => remove(record.id),
      danger: true,
      confirm: {
        title: 'Delete Listing',
        content: 'Are you sure you want to delete this listing? This action cannot be undone.'
      }
    }
  ];

  // Filter fields configuration
  const filterFields: FilterField[] = [
    {
      key: 'propertyType',
      label: 'Property Type',
      type: 'select',
      placeholder: '-- Select Type --',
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
        { value: 'active', label: 'Active' },
        { value: 'inactive', label: 'Inactive' },
        { value: 'sold', label: 'Sold' },
        { value: 'rented', label: 'Rented' }
      ],
      onChange: (value) => setFilters({ status: value })
    },
    {
      key: 'location',
      label: 'Location',
      type: 'select',
      placeholder: '-- Select Location --',
      options: [
        { value: 'Dubai Marina', label: 'Dubai Marina' },
        { value: 'Emirates Hills', label: 'Emirates Hills' },
        { value: 'Downtown Dubai', label: 'Downtown Dubai' },
        { value: 'Palm Jumeirah', label: 'Palm Jumeirah' }
      ],
      onChange: (value) => setFilters({ location: value })
    },
    {
      key: 'bedrooms',
      label: 'Bedrooms',
      type: 'select',
      placeholder: '-- Select Bedrooms --',
      options: [
        { value: '1', label: '1 Bedroom' },
        { value: '2', label: '2 Bedrooms' },
        { value: '3', label: '3 Bedrooms' },
        { value: '4', label: '4+ Bedrooms' }
      ],
      onChange: (value) => setFilters({ bedrooms: value ? parseInt(value) : undefined })
    }
  ];

  const handleSearchTextChange = (value: string) => {
    setFilters({ search: value });
  };

  const handleSortChange = (value: string) => {
    switch (value) {
      case 'price-low':
        setSorting('price', 'asc');
        break;
      case 'price-high':
        setSorting('price', 'desc');
        break;
      case 'oldest':
        setSorting('createdAt', 'asc');
        break;
      default: // newest
        setSorting('createdAt', 'desc');
    }
  };

  return (
    <div style={{ padding: '24px', background: '#fff' }}>
      <PageHeader
        title="Property Listings"
        primaryAction={{
          key: 'add',
          label: 'Add New Listing',
          onClick: () => navigate('/listings/new')
        }}
        sortOptions={{
          value: 'newest',
          options: [
            { value: 'newest', label: 'Newest First' },
            { value: 'oldest', label: 'Oldest First' },
            { value: 'price-low', label: 'Price: Low to High' },
            { value: 'price-high', label: 'Price: High to Low' }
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
        data={listings}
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

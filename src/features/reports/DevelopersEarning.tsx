import React, { useState } from 'react';
import { Card, Input, Button, Avatar, Space } from 'antd';
import { SearchOutlined, DownloadOutlined } from '@ant-design/icons';

interface DeveloperRecord {
  key: string;
  image: string;
  developerName: string;
  location: string;
  email: string;
  totalListings: number;
  paymentsReceived: string;
  pendingAmount: string;
}

const DevelopersEarning: React.FC = () => {
  const [searchText, setSearchText] = useState('');

  const developerData: DeveloperRecord[] = [
    {
      key: '1',
      image: '/api/placeholder/40/40',
      developerName: 'UrbanNest Properties',
      location: 'Damac Hills',
      email: 'contact@urbannest.ae',
      totalListings: 502,
      paymentsReceived: '$3,909,000',
      pendingAmount: '$84,000'
    },
    {
      key: '2',
      image: '/api/placeholder/40/40',
      developerName: 'Pearl Horizon Real Estate',
      location: 'Deira',
      email: 'sales@pearlhorizon.com',
      totalListings: 48,
      paymentsReceived: '$1,500,000',
      pendingAmount: '$41,098'
    },
    {
      key: '3',
      image: '/api/placeholder/40/40',
      developerName: 'Skyline Ventures',
      location: 'Palm Jumeirah',
      email: 'info@skylineprop.ae',
      totalListings: 211,
      paymentsReceived: '$2,999,999',
      pendingAmount: '$84,000'
    },
    {
      key: '4',
      image: '/api/placeholder/40/40',
      developerName: 'Elite Home Builders',
      location: 'Emirates Hills',
      email: 'support@elitehomebuild.ae',
      totalListings: 187,
      paymentsReceived: '$3,909,000',
      pendingAmount: '$84,000'
    },
    {
      key: '5',
      image: '/api/placeholder/40/40',
      developerName: 'FutureCity Developers',
      location: 'Sheikh Zayed Road',
      email: 'hello@futurecityuae.com',
      totalListings: 222,
      paymentsReceived: '$1,500,000',
      pendingAmount: '$41,098'
    },
    {
      key: '6',
      image: '/api/placeholder/40/40',
      developerName: 'UrbanNest Properties',
      location: 'Damac Hills',
      email: 'contact@urbannest.ae',
      totalListings: 502,
      paymentsReceived: '$2,999,999',
      pendingAmount: '$7,890'
    },
    {
      key: '7',
      image: '/api/placeholder/40/40',
      developerName: 'Skyline Ventures',
      location: 'Palm Jumeirah',
      email: 'info@skylineprop.ae',
      totalListings: 211,
      paymentsReceived: '$3,909,000',
      pendingAmount: '$84,000'
    },
    {
      key: '8',
      image: '/api/placeholder/40/40',
      developerName: 'Pearl Horizon Real Estate',
      location: 'Deira',
      email: 'sales@pearlhorizon.com',
      totalListings: 48,
      paymentsReceived: '$1,500,000',
      pendingAmount: '$41,098'
    },
    {
      key: '9',
      image: '/api/placeholder/40/40',
      developerName: 'Elite Home Builders',
      location: 'Emirates Hills',
      email: 'support@elitehomebuild.ae',
      totalListings: 187,
      paymentsReceived: '$3,909,000',
      pendingAmount: '$7,890'
    },
    {
      key: '10',
      image: '/api/placeholder/40/40',
      developerName: 'FutureCity Developers',
      location: 'Sheikh Zayed Road',
      email: 'hello@futurecityuae.com',
      totalListings: 222,
      paymentsReceived: '$1,500,000',
      pendingAmount: '$41,098'
    }
  ];

  const handleDownloadReport = () => {
    // Handle download report functionality
    console.log('Downloading report...');
  };

  return (
    <div style={{ padding: '24px', background: '#ffffff', minHeight: '100vh' }}>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#1f2937' }}>
          Developers Earning
        </h1>
        <Button
          type="primary"
          icon={<DownloadOutlined />}
          onClick={handleDownloadReport}
          style={{
            background: '#8b5cf6',
            borderColor: '#8b5cf6',
            borderRadius: '6px',
            fontWeight: '500',
            height: '40px',
            paddingLeft: '20px',
            paddingRight: '20px'
          }}
        >
          Download Report
        </Button>
      </div>

      <Card style={{ marginBottom: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
        <Input
          placeholder="Search developer..."
          prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: '100%', maxWidth: '400px' }}
        />
      </Card>

      <Card style={{ borderRadius: '8px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
        {/* Table Header */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '60px 1fr 1fr 1fr 120px 150px 120px',
          gap: '16px',
          padding: '16px 0',
          borderBottom: '1px solid #e5e7eb',
          fontWeight: '600',
          color: '#374151',
          fontSize: '14px'
        }}>
          <div>Image</div>
          <div>Developer Name</div>
          <div>Location</div>
          <div>Email</div>
          <div>Total Listings</div>
          <div>Payments Received</div>
          <div>Pending Amount</div>
        </div>

        {/* Table Body */}
        {developerData.map((developer) => (
          <div
            key={developer.key}
            style={{
              display: 'grid',
              gridTemplateColumns: '60px 1fr 1fr 1fr 120px 150px 120px',
              gap: '16px',
              padding: '16px 0',
              borderBottom: '1px solid #f3f4f6',
              alignItems: 'center'
            }}
          >
            <div>
              <Avatar
                src={developer.image}
                size={40}
                style={{ backgroundColor: '#f3f4f6' }}
              />
            </div>
            <div style={{ fontWeight: '500', color: '#1f2937' }}>
              {developer.developerName}
            </div>
            <div style={{ color: '#6b7280' }}>
              {developer.location}
            </div>
            <div style={{ color: '#6b7280' }}>
              {developer.email}
            </div>
            <div style={{ fontWeight: '500', color: '#1f2937' }}>
              {developer.totalListings}
            </div>
            <div style={{ fontWeight: '500', color: '#1f2937' }}>
              {developer.paymentsReceived}
            </div>
            <div style={{ fontWeight: '500', color: '#059669' }}>
              {developer.pendingAmount}
            </div>
          </div>
        ))}
      </Card>

      {/* Pagination */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginTop: '24px' 
      }}>
        <div style={{ color: '#6b7280', fontSize: '14px' }}>
          Showing 1 to 10 of 65 entries
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button
            style={{
              border: '1px solid #d1d5db',
              color: '#6b7280',
              borderRadius: '4px'
            }}
          >
            Previous
          </Button>
          {[1, 2, 3, 4, 5].map((page) => (
            <Button
              key={page}
              style={{
                backgroundColor: page === 1 ? '#8b5cf6' : 'transparent',
                color: page === 1 ? 'white' : '#374151',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                minWidth: '32px'
              }}
            >
              {page}
            </Button>
          ))}
          <span style={{ padding: '0 8px', color: '#6b7280' }}>...</span>
          <Button
            style={{
              border: '1px solid #d1d5db',
              color: '#374151',
              borderRadius: '4px'
            }}
          >
            12
          </Button>
          <Button
            style={{
              border: '1px solid #d1d5db',
              color: '#6b7280',
              borderRadius: '4px'
            }}
          >
            Next
          </Button>
        </div>
      </div>

      <div style={{ 
        textAlign: 'center', 
        marginTop: '24px', 
        color: '#9ca3af', 
        fontSize: '14px' 
      }}>
        Copyright 2025© <span style={{ color: '#8b5cf6' }}>Propmap</span> All Rights Reserved.
      </div>
    </div>
  );
};

export default DevelopersEarning;

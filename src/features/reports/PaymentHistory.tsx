import React, { useState } from 'react';
import { Table, Card, Select, DatePicker, Input, Button, Space, Tag } from 'antd';
import { SearchOutlined, SortAscendingOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

const { Option } = Select;
const { RangePicker } = DatePicker;

interface PaymentRecord {
  key: string;
  transactionId: string;
  developerName: string;
  propertyName: string;
  dateListed: string;
  totalAmount: string;
  serviceCharge: string;
}

const PaymentHistory: React.FC = () => {
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('Newest');

  const paymentData: PaymentRecord[] = [
    {
      key: '1',
      transactionId: 'TXN-9842351-DM',
      developerName: 'UrbanNest Properties',
      propertyName: 'JVC Studio Prime',
      dateListed: '2025-01-12',
      totalAmount: '$2,999,999',
      serviceCharge: '$2,500'
    },
    {
      key: '2',
      transactionId: 'TXN-9821773-JVC',
      developerName: 'Pearl Horizon Real Estate',
      propertyName: 'Arabian Ranches Villa',
      dateListed: '2024-09-01',
      totalAmount: '$3,999,999',
      serviceCharge: '$5,000'
    },
    {
      key: '3',
      transactionId: 'TXN-9815340-AR',
      developerName: 'UrbanNest Properties',
      propertyName: 'JVC Studio Prime',
      dateListed: '2025-01-28',
      totalAmount: '$5,000,000',
      serviceCharge: '$1,800'
    },
    {
      key: '4',
      transactionId: 'TXN-9821773-JVC',
      developerName: 'FutureCity Developers',
      propertyName: 'Marina Heights 2BHK',
      dateListed: '2025-04-17',
      totalAmount: '$3,909,000',
      serviceCharge: '$4,520'
    },
    {
      key: '5',
      transactionId: 'TXN-9815340-AR',
      developerName: 'Skyline Ventures',
      propertyName: '1 BR Apartment for Sale',
      dateListed: '2025-01-12',
      totalAmount: '$2,999,999',
      serviceCharge: '$5,000'
    },
    {
      key: '6',
      transactionId: 'TXN-9842351-DM',
      developerName: 'Pearl Horizon Real Estate',
      propertyName: 'Villa for Sale',
      dateListed: '2025-01-28',
      totalAmount: '$5,000,000',
      serviceCharge: '$4,520'
    },
    {
      key: '7',
      transactionId: 'TXN-9815340-AR',
      developerName: 'UrbanNest Properties',
      propertyName: '3 BR Apartment for Sale',
      dateListed: '2025-04-17',
      totalAmount: '$3,909,000',
      serviceCharge: '$4,500'
    },
    {
      key: '8',
      transactionId: 'TXN-9821773-JVC',
      developerName: 'FutureCity Developers',
      propertyName: 'Arabian Ranches Villa',
      dateListed: '2024-09-01',
      totalAmount: '$3,999,999',
      serviceCharge: '$2,500'
    },
    {
      key: '9',
      transactionId: 'TXN-9842351-DM',
      developerName: 'Pearl Horizon Real Estate',
      propertyName: 'JVC Studio Prime',
      dateListed: '2025-01-12',
      totalAmount: '$2,999,999',
      serviceCharge: '$5,000'
    },
    {
      key: '10',
      transactionId: 'TXN-9815340-AR',
      developerName: 'Skyline Ventures',
      propertyName: 'Marina Heights 2BHK',
      dateListed: '2024-12-29',
      totalAmount: '$1,500,000',
      serviceCharge: '$1,800'
    }
  ];

  const columns: ColumnsType<PaymentRecord> = [
    {
      title: 'Transaction ID',
      dataIndex: 'transactionId',
      key: 'transactionId',
      render: (text: string) => (
        <span style={{ color: '#dc2626', fontWeight: '500' }}>{text}</span>
      ),
    },
    {
      title: 'Developer Name',
      dataIndex: 'developerName',
      key: 'developerName',
    },
    {
      title: 'Property Name',
      dataIndex: 'propertyName',
      key: 'propertyName',
    },
    {
      title: 'Date Listed',
      dataIndex: 'dateListed',
      key: 'dateListed',
    },
    {
      title: 'Total Amount',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (text: string) => (
        <span style={{ fontWeight: '500' }}>{text}</span>
      ),
    },
    {
      title: 'Service Charge',
      dataIndex: 'serviceCharge',
      key: 'serviceCharge',
      render: (charge: string) => (
        <span style={{ fontWeight: '500', color: '#059669' }}>{charge}</span>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', background: '#ffffff', minHeight: '100vh' }}>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#1f2937' }}>
          Payment History
        </h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <SortAscendingOutlined style={{ color: '#6b7280' }} />
          <span style={{ color: '#6b7280', fontSize: '14px' }}>Sort by:</span>
          <Select
            value={sortBy}
            onChange={setSortBy}
            style={{ width: 120 }}
            size="small"
          >
            <Option value="Newest">Newest</Option>
            <Option value="Oldest">Oldest</Option>
            <Option value="Amount">Amount</Option>
          </Select>
        </div>
      </div>

      <Card style={{ marginBottom: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'end' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>
              Developer:
            </label>
            <Select
              placeholder="--Select Developer--"
              style={{ width: '100%' }}
              allowClear
            >
              <Option value="urbannest">UrbanNest Properties</Option>
              <Option value="pearl">Pearl Horizon Real Estate</Option>
              <Option value="future">FutureCity Developers</Option>
              <Option value="skyline">Skyline Ventures</Option>
            </Select>
          </div>

          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>
              Property Type:
            </label>
            <Select
              placeholder="--Select Property Type--"
              style={{ width: '100%' }}
              allowClear
            >
              <Option value="apartment">Apartment</Option>
              <Option value="villa">Villa</Option>
              <Option value="studio">Studio</Option>
              <Option value="townhouse">Townhouse</Option>
            </Select>
          </div>

          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>
              Status:
            </label>
            <Select
              placeholder="--Select Status--"
              style={{ width: '100%' }}
              allowClear
            >
              <Option value="paid">Paid</Option>
              <Option value="pending">Pending</Option>
              <Option value="processing">Processing</Option>
            </Select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', marginTop: '16px', flexWrap: 'wrap', alignItems: 'end' }}>
          <div style={{ flex: 1, minWidth: '150px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>
              From:
            </label>
            <DatePicker
              placeholder="MM/DD/YYYY"
              style={{ width: '100%' }}
              format="MM/DD/YYYY"
            />
          </div>

          <div style={{ flex: 1, minWidth: '150px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500', color: '#374151' }}>
              To:
            </label>
            <DatePicker
              placeholder="MM/DD/YYYY"
              style={{ width: '100%' }}
              format="MM/DD/YYYY"
            />
          </div>

          <div style={{ flex: 2, minWidth: '250px' }}>
            <Input
              placeholder="Search anything..."
              prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: '100%' }}
            />
          </div>

          <Button
            type="primary"
            style={{
              background: '#8b5cf6',
              borderColor: '#8b5cf6',
              borderRadius: '6px',
              fontWeight: '500',
              height: '32px',
              paddingLeft: '24px',
              paddingRight: '24px'
            }}
          >
            Search
          </Button>
        </div>
      </Card>

      <Card style={{ borderRadius: '8px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
        <Table
          columns={columns}
          dataSource={paymentData}
          pagination={{
            current: 1,
            pageSize: 10,
            total: 65,
            showSizeChanger: false,
            showQuickJumper: false,
            showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
            itemRender: (current, type, originalElement) => {
              if (type === 'page') {
                return (
                  <span
                    style={{
                      padding: '4px 8px',
                      borderRadius: '4px',
                      backgroundColor: current === 1 ? '#8b5cf6' : 'transparent',
                      color: current === 1 ? 'white' : '#374151',
                      border: '1px solid #d1d5db',
                      cursor: 'pointer'
                    }}
                  >
                    {current}
                  </span>
                );
              }
              return originalElement;
            },
          }}
          style={{ marginTop: '16px' }}
        />
      </Card>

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

export default PaymentHistory;

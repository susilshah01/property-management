import React from 'react';
import { Card, Row, Col, Input, Select, DatePicker, Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const { Option } = Select;

export interface FilterField {
  key: string;
  label: string;
  type: 'text' | 'select' | 'date' | 'dateRange';
  placeholder?: string;
  options?: { value: string; label: string }[];
  value?: any;
  onChange?: (value: any) => void;
}

export interface FilterPanelProps {
  fields: FilterField[];
  onSearch?: () => void;
  onReset?: () => void;
  loading?: boolean;
  searchText?: string;
  onSearchTextChange?: (value: string) => void;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  fields,
  onSearch,
  onReset,
  loading = false,
  searchText = '',
  onSearchTextChange
}) => {
  const renderField = (field: FilterField) => {
    const commonProps = {
      style: { width: '100%' },
      placeholder: field.placeholder,
      value: field.value,
      onChange: field.onChange,
      allowClear: true
    };

    switch (field.type) {
      case 'select':
        return (
          <Select {...commonProps}>
            {field.options?.map(option => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        );

      case 'date':
        return (
          <DatePicker
            {...commonProps}
            format="MM/DD/YYYY"
          />
        );

      case 'dateRange':
        return (
          <DatePicker.RangePicker
            style={{ width: '100%' }}
            placeholder={field.placeholder ? [field.placeholder, field.placeholder] : ['Start Date', 'End Date']}
            value={field.value}
            onChange={field.onChange}
            allowClear={true}
            format="MM/DD/YYYY"
          />
        );

      default: // text
        return <Input {...commonProps} />;
    }
  };

  return (
    <Card style={{ marginBottom: '24px' }}>
      <Row gutter={[16, 16]} align="bottom">
        {fields.map(field => (
          <Col key={field.key} xs={24} sm={12} md={8} lg={6}>
            <div>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontSize: '14px',
                fontWeight: '500',
                color: '#374151'
              }}>
                {field.label}:
              </label>
              {renderField(field)}
            </div>
          </Col>
        ))}

        {/* Search input and buttons */}
        <Col xs={24} sm={12} md={8} lg={6}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'end' }}>
            <Input
              placeholder="Search anything..."
              prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
              value={searchText}
              onChange={(e) => onSearchTextChange?.(e.target.value)}
              style={{ flex: 1, minWidth: '200px' }}
              onPressEnter={onSearch}
            />
            <Button
              type="primary"
              loading={loading}
              onClick={onSearch}
              style={{
                background: '#8b5cf6',
                borderColor: '#8b5cf6',
                minWidth: '80px'
              }}
            >
              Search
            </Button>
            {onReset && (
              <Button onClick={onReset} style={{ minWidth: '60px' }}>
                Reset
              </Button>
            )}
          </div>
        </Col>
      </Row>
    </Card>
  );
};

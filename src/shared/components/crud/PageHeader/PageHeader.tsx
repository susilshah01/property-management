import React from 'react';
import { Button, Typography, Space, Dropdown } from 'antd';
import { ArrowLeftOutlined, PlusOutlined, MoreOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';

const { Title } = Typography;

export interface PageAction {
  key: string;
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  type?: 'primary' | 'default' | 'dashed' | 'link' | 'text';
  danger?: boolean;
  loading?: boolean;
}

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  primaryAction?: PageAction;
  actions?: PageAction[];
  extra?: React.ReactNode;
  sortOptions?: {
    value: string;
    options: { value: string; label: string }[];
    onChange: (value: string) => void;
  };
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  onBack,
  primaryAction,
  actions = [],
  extra,
  sortOptions
}) => {
  const renderActions = () => {
    const allActions = [];

    // Primary action
    if (primaryAction) {
      allActions.push(
        <Button
          key={primaryAction.key}
          type={primaryAction.type || 'primary'}
          icon={primaryAction.icon || <PlusOutlined />}
          onClick={primaryAction.onClick}
          danger={primaryAction.danger}
          loading={primaryAction.loading}
        >
          {primaryAction.label}
        </Button>
      );
    }

    // Secondary actions
    if (actions.length > 0) {
      if (actions.length === 1) {
        const action = actions[0];
        allActions.push(
          <Button
            key={action.key}
            type={action.type || 'default'}
            icon={action.icon}
            onClick={action.onClick}
            danger={action.danger}
            loading={action.loading}
          >
            {action.label}
          </Button>
        );
      } else {
        // Multiple actions in dropdown
        const menuItems: MenuProps['items'] = actions.map(action => ({
          key: action.key,
          label: action.label,
          icon: action.icon,
          danger: action.danger,
          onClick: action.onClick
        }));

        allActions.push(
          <Dropdown key="more-actions" menu={{ items: menuItems }} placement="bottomRight">
            <Button icon={<MoreOutlined />} />
          </Dropdown>
        );
      }
    }

    return allActions;
  };

  const renderSortOptions = () => {
    if (!sortOptions) return null;

    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '14px', color: '#6b7280' }}>Sort by:</span>
        <select
          value={sortOptions.value}
          onChange={(e) => sortOptions.onChange(e.target.value)}
          style={{
            padding: '4px 8px',
            border: '1px solid #d1d5db',
            borderRadius: '4px',
            fontSize: '14px',
            backgroundColor: 'white'
          }}
        >
          {sortOptions.options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
      flexWrap: 'wrap',
      gap: '16px'
    }}>
      {/* Left side - Title and back button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
        {showBack && (
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={onBack}
            style={{
              border: 'none',
              boxShadow: 'none',
              padding: '4px 8px',
              display: 'flex',
              alignItems: 'center',
              color: '#6b7280'
            }}
          >
            {subtitle || 'Back'}
          </Button>
        )}
        
        {!showBack && (
          <div>
            <Title level={3} style={{ margin: 0, color: '#374151' }}>
              {title}
            </Title>
            {subtitle && (
              <div style={{ color: '#6b7280', fontSize: '14px', marginTop: '4px' }}>
                {subtitle}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right side - Actions and extras */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {renderSortOptions()}
        {extra}
        <Space>
          {renderActions()}
        </Space>
      </div>
    </div>
  );
};

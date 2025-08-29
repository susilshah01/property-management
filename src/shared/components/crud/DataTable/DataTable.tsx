import React from 'react';
import { Table, Button, Dropdown, Modal, Spin, Alert } from 'antd';
import { MoreOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { MenuProps } from 'antd';
import { BaseEntity } from '../../../api/base/types';

export interface DataTableColumn<T> {
  title: string;
  dataIndex: keyof T;
  key: string;
  width?: number;
  render?: (value: any, record: T, index: number) => React.ReactNode;
  sorter?: boolean;
  sortOrder?: 'ascend' | 'descend' | null;
}

export interface DataTableAction<T> {
  key: string;
  label: string;
  icon?: React.ReactNode;
  onClick: (record: T) => void;
  danger?: boolean;
  disabled?: (record: T) => boolean;
  confirm?: {
    title: string;
    content: string;
  };
}

export interface DataTableProps<T extends BaseEntity> {
  data: T[];
  columns: DataTableColumn<T>[];
  actions?: DataTableAction<T>[];
  loading?: boolean;
  error?: string | null;
  pagination?: {
    current: number;
    total: number;
    pageSize: number;
    onChange: (page: number) => void;
    disabled?: boolean;
  };
  onSort?: (sortBy: string, sortOrder: 'asc' | 'desc') => void;
  emptyText?: string;
  showSelection?: boolean;
  selectedRowKeys?: string[];
  onSelectionChange?: (selectedRowKeys: string[], selectedRows: T[]) => void;
  scroll?: { x?: number | string; y?: number | string };
}

export function DataTable<T extends BaseEntity>({
  data,
  columns,
  actions = [],
  loading = false,
  error = null,
  pagination,
  onSort,
  emptyText = 'No data available',
  showSelection = false,
  selectedRowKeys = [],
  onSelectionChange,
  scroll
}: DataTableProps<T>) {
  
  // Build table columns
  const tableColumns: ColumnsType<T> = [
    ...columns.map(col => ({
      title: col.title,
      dataIndex: col.dataIndex as string,
      key: col.key,
      width: col.width,
      render: col.render,
      sorter: col.sorter,
      sortOrder: col.sortOrder,
      onHeaderCell: col.sorter && onSort ? () => ({
        onClick: () => {
          const order = col.sortOrder === 'ascend' ? 'desc' : 'asc';
          onSort(col.key, order);
        }
      }) : undefined
    })),
    
    // Actions column
    ...(actions.length > 0 ? [{
      title: 'Actions',
      key: 'actions',
      width: 80,
      render: (_: any, record: T) => {
        const menuItems: MenuProps['items'] = actions.map(action => ({
          key: action.key,
          label: action.label,
          icon: action.icon,
          danger: action.danger,
          disabled: action.disabled?.(record),
          onClick: () => {
            if (action.confirm) {
              Modal.confirm({
                title: action.confirm.title,
                content: action.confirm.content,
                icon: <ExclamationCircleOutlined />,
                okText: action.danger ? 'Delete' : 'Confirm',
                okType: action.danger ? 'danger' : 'primary',
                cancelText: 'Cancel',
                onOk: () => action.onClick(record)
              });
            } else {
              action.onClick(record);
            }
          }
        }));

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
      }
    }] : [])
  ];

  // Row selection config
  const rowSelection = showSelection ? {
    selectedRowKeys,
    onChange: (keys: React.Key[], rows: T[]) => {
      onSelectionChange?.(keys as string[], rows);
    }
  } : undefined;

  // Error state
  if (error) {
    return (
      <Alert
        message="Error Loading Data"
        description={error}
        type="error"
        showIcon
        style={{ marginBottom: 16 }}
      />
    );
  }

  return (
    <div>
      <Spin spinning={loading}>
        <Table<T>
          columns={tableColumns}
          dataSource={data.map(item => ({ ...item, key: item.id }))}
          pagination={pagination ? {
            current: pagination.current,
            total: pagination.total,
            pageSize: pagination.pageSize,
            onChange: pagination.onChange,
            disabled: pagination.disabled,
            showSizeChanger: false,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} of ${total} items`
          } : false}
          rowSelection={rowSelection}
          scroll={scroll}
          locale={{ emptyText }}
          size="middle"
        />
      </Spin>
    </div>
  );
}

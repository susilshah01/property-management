import React from 'react';
import { Card, Button, Table, Pagination } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';

interface ProjectData {
  key: string;
  image: string;
  name: string;
  location: string;
  type: string;
  handoverDate: string;
  projectViews: string;
  leads: string;
}

export const TopPerformingProjects: React.FC = () => {
  const projects: ProjectData[] = [
    {
      key: '1',
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=48&h=48&fit=crop&crop=center",
      name: "Azure Heights",
      location: "Damac Hills",
      type: "Apartment",
      handoverDate: "June 2027",
      projectViews: "6,854",
      leads: "504",
    },
    {
      key: '2',
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=48&h=48&fit=crop&crop=center",
      name: "Palm Vista Residencies",
      location: "Palm Jumeirah",
      type: "Apartment",
      handoverDate: "April 2028",
      projectViews: "6408",
      leads: "781",
    },
    {
      key: '3',
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=48&h=48&fit=crop&crop=center",
      name: "Crescent Horizon",
      location: "Deira",
      type: "Villa",
      handoverDate: "June 2027",
      projectViews: "5,854",
      leads: "1,084",
    },
    {
      key: '4',
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=48&h=48&fit=crop&crop=center",
      name: "Marina Edge Towers",
      location: "Emirates Hills",
      type: "Villa",
      handoverDate: "April 2028",
      projectViews: "781",
      leads: "405",
    },
    {
      key: '5',
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=48&h=48&fit=crop&crop=center",
      name: "The Sterling Gate",
      location: "Sheikh Zayed Road",
      type: "Villa",
      handoverDate: "June 2027",
      projectViews: "4057",
      leads: "807",
    },
  ];

  const columns: ColumnsType<ProjectData> = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      width: 80,
      render: (image: string, record: ProjectData) => (
        <img
          src={image || "/placeholder.svg"}
          alt={record.name}
          style={{ 
            width: '48px', 
            height: '48px', 
            borderRadius: '8px', 
            objectFit: 'cover' 
          }}
        />
      ),
    },
    {
      title: 'Project Name',
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => (
        <span style={{ fontWeight: 500, color: '#111827' }}>{name}</span>
      ),
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
      render: (location: string) => (
        <span style={{ color: '#6b7280' }}>{location}</span>
      ),
    },
    {
      title: 'Project Type',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <span style={{ color: '#6b7280' }}>{type}</span>
      ),
    },
    {
      title: 'Handover Date',
      dataIndex: 'handoverDate',
      key: 'handoverDate',
      render: (date: string) => (
        <span style={{ color: '#6b7280' }}>{date}</span>
      ),
    },
    {
      title: 'Project Views',
      dataIndex: 'projectViews',
      key: 'projectViews',
      render: (views: string) => (
        <span style={{ color: '#6b7280' }}>{views}</span>
      ),
    },
    {
      title: 'Leads',
      dataIndex: 'leads',
      key: 'leads',
      render: (leads: string) => (
        <span style={{ color: '#6b7280' }}>{leads}</span>
      ),
    },
  ];

  return (
    <Card 
      title={
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: 0 }}>
            Top Performing Projects
          </h2>
          <Button 
            type="text" 
            style={{ boxShadow: '0px 0px 14px 0px #0000000A' }}
          >
            View All
          </Button>
        </div>
      }
      style={{ marginBottom: '24px', boxShadow: '0px 0px 14px 0px #0000000A' }}
    >
      <Table
        columns={columns}
        dataSource={projects}
        pagination={false}
        rowClassName={() => 'hover:bg-gray-50'}
        style={{ marginBottom: '24px' }}
      />

      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between' 
      }}>
        <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
          Showing 1 to 5 of 65 entries
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Button icon={<LeftOutlined />}>
            Previous
          </Button>
          <Button 
            type="primary"
            style={{ 
              background: '#7A41F7', 
              borderColor: '#7A41F7' 
            }}
          >
            1
          </Button>
          <Button>2</Button>
          <Button>3</Button>
          <Button>4</Button>
          <Button>5</Button>
          <span style={{ color: '#9ca3af' }}>...</span>
          <Button>12</Button>
          <Button icon={<RightOutlined />}>
            Next
          </Button>
        </div>
      </div>
    </Card>
  );
};

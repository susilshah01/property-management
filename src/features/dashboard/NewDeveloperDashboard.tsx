import React from 'react';
import { Card, Row, Col, Select, Button, DatePicker, Typography } from 'antd';
import { FilterOutlined } from '@ant-design/icons';
import { Column, Line } from '@ant-design/plots';
import { ProjectStatsCards } from './components/ProjectStatsCards';
import { TopPerformingProjects } from './components/TopPerformingProjects';
import { RecentInquiries } from './components/RecentInquiries';

const { Text } = Typography;

// Lead Funnel per Project - Using @ant-design/plots
const LeadFunnelChart: React.FC = () => {
  const projects = [
    { name: "Azure Heights", inquiry: 52, contacted: 181, projectVisit: 63 },
    { name: "Palm Vista Residencies", inquiry: 163, contacted: 74, projectVisit: 267 },
    { name: "Crescent Horizon", inquiry: 40, contacted: 504, projectVisit: 84 },
    { name: "Marina Edge Towers", inquiry: 167, contacted: 69, projectVisit: 154 },
    { name: "The Sterling Gate", inquiry: 64, contacted: 89, projectVisit: 108 },
  ];

  // Transform data for grouped column chart
  const chartData = projects.flatMap(project => [
    { project: project.name.split(' ')[0], type: 'Inquiries', value: project.inquiry || 0 },
    { project: project.name.split(' ')[0], type: 'Contacted', value: project.contacted || 0 },
    { project: project.name.split(' ')[0], type: 'Visits', value: project.projectVisit || 0 }
  ]);

  const config = {
    data: chartData,
    xField: 'project',
    yField: 'value',
    seriesField: 'type',
    isGroup: true,
    columnStyle: {
      radius: [4, 4, 0, 0],
    },
    color: ['#FF8A65', '#26C6DA', '#42A5F5'],
    legend: {
      position: 'bottom' as const,
    },
    xAxis: {
      label: {
        style: {
          fontSize: 12,
          fill: '#6b7280',
        },
      },
    },
    yAxis: {
      label: {
        style: {
          fontSize: 12,
          fill: '#6b7280',
        },
      },
      grid: {
        line: {
          style: {
            stroke: '#f0f0f0',
            lineWidth: 1,
          },
        },
      },
    },
    tooltip: {
      shared: true,
      showMarkers: false,
    },
    interactions: [{ type: 'element-active' }],
  };

  return (
    <Card 
      title={
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
            Lead Funnel per Project
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FilterOutlined style={{ color: '#6b7280' }} />
              <span style={{ fontSize: '14px', color: '#6b7280' }}>Sort by:</span>
              <Select
                defaultValue="newest"
                style={{ width: 150 }}
                options={[
                  { value: 'newest', label: 'Newest Projects' },
                  { value: 'oldest', label: 'Oldest Projects' },
                  { value: 'most-leads', label: 'Most Leads' }
                ]}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>From:</span>
              <DatePicker placeholder="MM/DD/YYYY" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>To:</span>
              <DatePicker placeholder="MM/DD/YYYY" />
            </div>
            <Button type="primary" style={{ backgroundColor: '#7A41F7', borderColor: '#7A41F7' }}>
              Search
            </Button>
          </div>
        </div>
      }
      style={{ 
        marginBottom: '32px', 
        borderRadius: '16px',
        boxShadow: '0px 0px 14px 0px #0000000A'
      }}
      bodyStyle={{ padding: '24px' }}
    >
      <div style={{ height: '400px', width: '100%' }}>
        <Column {...config} height={400} />
      </div>
    </Card>
  );
};

// Project Downloads Chart - Using @ant-design/plots Line Chart
const ProjectDownloadsChart: React.FC = () => {
  const monthlyData = [
    { month: 'Dec 2023', downloads: 45 },
    { month: 'Jan 2024', downloads: 28 },
    { month: 'Feb 2024', downloads: 62 },
    { month: 'Mar 2024', downloads: 38 },
    { month: 'Apr 2024', downloads: 71 },
    { month: 'May 2024', downloads: 55 },
    { month: 'Jun 2024', downloads: 89 },
    { month: 'Jul 2024', downloads: 43 },
    { month: 'Aug 2024', downloads: 67 },
    { month: 'Sep 2024', downloads: 52 },
    { month: 'Oct 2024', downloads: 78 },
    { month: 'Nov 2024', downloads: 91 }
  ];

  const config = {
    data: monthlyData,
    xField: 'month',
    yField: 'downloads',
    smooth: true,
    color: '#7A41F7',
    point: {
      size: 4,
      shape: 'circle',
      style: {
        fill: '#7A41F7',
        stroke: '#fff',
        lineWidth: 2,
      },
    },
    xAxis: {
      label: {
        style: {
          fontSize: 12,
          fill: '#6b7280',
        },
      },
    },
    yAxis: {
      label: {
        style: {
          fontSize: 12,
          fill: '#6b7280',
        },
      },
      grid: {
        line: {
          style: {
            stroke: '#f0f0f0',
            lineWidth: 1,
          },
        },
      },
    },
    tooltip: {
      showMarkers: true,
      shared: true,
    },
  };

  return (
    <Card 
      title={
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', margin: 0 }}>
            Project Catalogue Downloads
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FilterOutlined style={{ color: '#6b7280' }} />
              <span style={{ fontSize: '14px', color: '#6b7280' }}>Sort by:</span>
              <Select
                defaultValue="newest"
                style={{ width: 150 }}
                options={[
                  { value: 'newest', label: 'Newest Projects' },
                  { value: 'oldest', label: 'Oldest Projects' },
                  { value: 'most-downloads', label: 'Most Downloads' }
                ]}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>From:</span>
              <DatePicker placeholder="MM/DD/YYYY" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '14px', color: '#6b7280' }}>To:</span>
              <DatePicker placeholder="MM/DD/YYYY" />
            </div>
            <Button type="primary" style={{ backgroundColor: '#7A41F7', borderColor: '#7A41F7' }}>
              Search
            </Button>
          </div>
        </div>
      }
      style={{ 
        marginBottom: '32px', 
        borderRadius: '16px',
        boxShadow: '0px 0px 14px 0px #0000000A'
      }}
      bodyStyle={{ padding: '24px' }}
    >
      <div style={{ height: '300px', width: '100%' }}>
        <Line {...config} height={300} />
      </div>
    </Card>
  );
};

const NewDeveloperDashboard: React.FC = () => {
  return (
    <div style={{ 
      padding: '24px', 
      minHeight: 'calc(100vh - 64px)'
    }}>
      <ProjectStatsCards />
      
      <Row gutter={[24, 24]}>
        <Col xs={24}>
          <LeadFunnelChart />
        </Col>
        <Col xs={24}>
          <ProjectDownloadsChart />
        </Col>
        <Col xs={24}>
          <TopPerformingProjects />
        </Col>
        <Col xs={24}>
          <RecentInquiries />
        </Col>
      </Row>
    </div>
  );
};

export default NewDeveloperDashboard;

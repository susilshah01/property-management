import React from 'react';
import { Card, Button, Select, DatePicker, Row, Col } from 'antd';
import { CalendarOutlined, SearchOutlined } from '@ant-design/icons';

const { RangePicker } = DatePicker;

export const LeadFunnelChart: React.FC = () => {
  const projects = [
    { name: "Azure Heights", inquiry: 52, contacted: 181, projectVisit: 63 },
    { name: "Palm Vista Residencies", inquiry: 163, contacted: 74, projectVisit: 267 },
    { name: "Crescent Horizon", inquiry: 40, contacted: 504, projectVisit: 84 },
    { name: "Marina Edge Towers", inquiry: 167, contacted: 69, projectVisit: 154 },
    { name: "The Sterling Gate", inquiry: 64, contacted: 89, projectVisit: 108 },
  ];

  const getBarWidth = (value: number, total: number) => {
    return (value / total) * 100;
  };

  return (
    <Card 
      title={
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 600, color: '#111827', margin: 0 }}>
            Lead Funnel per Project
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '14px', color: '#6b7280' }}>Sort by:</span>
            <Select
              defaultValue="newest"
              style={{ width: 140 }}
              size="small"
              bordered={false}
              options={[
                { value: 'newest', label: 'Newest Projects' }
              ]}
            />
          </div>
        </div>
      }
      style={{ marginBottom: '24px', borderRadius: '12px' }}
      bodyStyle={{ padding: '20px' }}
    >
      <div style={{ marginBottom: '24px' }}>
        <Row gutter={16} align="middle">
          <Col>
            <span style={{ fontSize: '14px', color: '#6b7280', marginRight: '8px' }}>From</span>
            <DatePicker 
              placeholder="MM/DD/YYYY"
              suffixIcon={<CalendarOutlined />}
              style={{ marginRight: '16px' }}
            />
          </Col>
          <Col>
            <span style={{ fontSize: '14px', color: '#6b7280', marginRight: '8px' }}>To</span>
            <DatePicker 
              placeholder="MM/DD/YYYY"
              suffixIcon={<CalendarOutlined />}
              style={{ marginRight: '16px' }}
            />
          </Col>
          <Col>
            <Button 
              type="primary" 
              icon={<SearchOutlined />}
              style={{ 
                background: '#7A41F7', 
                borderColor: '#7A41F7' 
              }}
            >
              Search
            </Button>
          </Col>
        </Row>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {projects.map((project, index) => {
          const total = project.inquiry + project.contacted + project.projectVisit;
          return (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ 
                width: '160px', 
                fontSize: '14px', 
                fontWeight: 500, 
                color: '#374151', 
                textAlign: 'right' 
              }}>
                {project.name}
              </div>
              <div style={{ 
                flex: 1, 
                display: 'flex', 
                height: '32px', 
                background: '#f3f4f6', 
                borderRadius: '4px', 
                overflow: 'hidden' 
              }}>
                <div
                  style={{
                    background: '#10b981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '12px',
                    fontWeight: 500,
                    width: `${getBarWidth(project.inquiry, total)}%`
                  }}
                >
                  {project.inquiry}
                </div>
                <div
                  style={{
                    background: '#2563eb',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '12px',
                    fontWeight: 500,
                    width: `${getBarWidth(project.contacted, total)}%`
                  }}
                >
                  {project.contacted}
                </div>
                <div
                  style={{
                    background: '#7A41F7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '12px',
                    fontWeight: 500,
                    width: `${getBarWidth(project.projectVisit, total)}%`
                  }}
                >
                  {project.projectVisit}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '24px', 
        marginTop: '24px', 
        fontSize: '14px' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '12px', height: '12px', background: '#10b981', borderRadius: '2px' }}></div>
          <span>Inquiry</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '12px', height: '12px', background: '#2563eb', borderRadius: '2px' }}></div>
          <span>Contacted</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '12px', height: '12px', background: '#7A41F7', borderRadius: '2px' }}></div>
          <span>Project Visit</span>
        </div>
      </div>
    </Card>
  );
};

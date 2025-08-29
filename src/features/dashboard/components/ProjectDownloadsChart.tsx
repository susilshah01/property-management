import React from 'react';
import { Card, Button, Select, DatePicker, Row, Col } from 'antd';
import { CalendarOutlined, SearchOutlined } from '@ant-design/icons';

export const ProjectDownloadsChart: React.FC = () => {
  const downloadData = [
    { name: "Palm Vista Residencies", downloads: 3200 },
    { name: "Azure Heights", downloads: 2800 },
    { name: "Burj Khalifa Views", downloads: 3800 },
    { name: "Marina Shore Villas", downloads: 2200 },
    { name: "Horizonte Towers", downloads: 3400 },
    { name: "Skyline Residences", downloads: 3100 },
    { name: "Marina Edge Towers", downloads: 2600 },
    { name: "The Sterling Gate", downloads: 3200 },
    { name: "Aurora Heights", downloads: 2900 },
    { name: "The Sterling Gate", downloads: 3400 },
  ];

  const maxDownloads = Math.max(...downloadData.map((d) => d.downloads));

  return (
    <Card 
      title={
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 600, color: '#111827', margin: 0 }}>
            Project Catalogue Downloads
          </h2>
          <Select
            defaultValue="newest"
            style={{ width: 150 }}
            size="small"
            options={[
              { value: 'newest', label: 'Newest Projects' }
            ]}
          />
        </div>
      }
      style={{ marginBottom: '24px' }}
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

      <div style={{ 
        display: 'flex', 
        alignItems: 'flex-end', 
        justifyContent: 'space-between', 
        height: '256px', 
        gap: '8px',
        marginBottom: '16px'
      }}>
        {downloadData.map((item, index) => (
          <div key={index} style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            flex: 1 
          }}>
            <div
              style={{
                background: '#7A41F7',
                borderRadius: '4px 4px 0 0',
                width: '100%',
                minWidth: '20px',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                color: 'white',
                fontSize: '12px',
                fontWeight: 500,
                paddingBottom: '8px',
                height: `${(item.downloads / maxDownloads) * 200}px`
              }}
            >
              {item.downloads > 3000 ? item.downloads : ""}
            </div>
            <div style={{ 
              fontSize: '12px', 
              color: '#6b7280', 
              marginTop: '8px', 
              textAlign: 'center', 
              lineHeight: '1.2',
              maxWidth: '60px'
            }}>
              {item.name.split(" ").map((word, i) => (
                <div key={i}>{word}</div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        fontSize: '12px', 
        color: '#6b7280' 
      }}>
        <span>0</span>
        <span>1000</span>
        <span>2000</span>
        <span>3000</span>
        <span>4000</span>
      </div>
    </Card>
  );
};

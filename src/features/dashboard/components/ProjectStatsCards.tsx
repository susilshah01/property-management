import React from 'react';
import { Card, Row, Col } from 'antd';
import { RiseOutlined, FallOutlined } from '@ant-design/icons';

export const ProjectStatsCards: React.FC = () => {
  const stats = [
    {
      title: "Total Projects",
      value: "32",
      change: "+12.02%",
      bgColor: "#003295",
      chartType: "wave"
    },
    {
      title: "Active Projects", 
      value: "21",
      change: "+14.80%",
      bgColor: "#00A282",
      chartType: "bars"
    },
    {
      title: "Pending Projects",
      value: "4", 
      change: "-23.05%",
      bgColor: "#7C00E2",
      chartType: "donut"
    },
    {
      title: "Inactive Projects",
      value: "7",
      change: "-50.15%",
      bgColor: "#C200CC",
      chartType: "area"
    },
  ];

  return (
    <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
      {stats.map((stat, index) => (
        <Col xs={24} sm={12} lg={6} key={index}>
          <Card
            style={{
              background: stat.bgColor,
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              border: 'none',
              borderRadius: '12px',
              height: '160px'
            }}
            bodyStyle={{ padding: '24px', height: '100%', position: 'relative' }}
          >
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div style={{ marginBottom: '8px' }}>
                <p style={{ 
                  color: 'rgba(255, 255, 255, 0.9)', 
                  fontSize: '14px', 
                  fontWeight: 500, 
                  margin: 0,
                  textTransform: 'capitalize'
                }}>
                  {stat.title}
                </p>
              </div>
              
              <div style={{ marginBottom: '12px' }}>
                <h2 style={{ 
                  fontSize: '36px', 
                  fontWeight: 'bold', 
                  margin: 0,
                  color: 'white',
                  lineHeight: 1
                }}>
                  {stat.value}
                </h2>
                <p style={{ 
                  color: stat.change.startsWith('+') ? '#4ade80' : '#f87171', 
                  fontSize: '14px', 
                  fontWeight: 600, 
                  margin: '4px 0 0 0'
                }}>
                  {stat.change}
                </p>
              </div>
            </div>
            
            {/* Chart Graphics */}
            <div style={{
              position: 'absolute',
              bottom: '0',
              right: '0',
              width: '100%',
              height: '60px',
              opacity: 0.3,
              overflow: 'hidden'
            }}>
              {stat.chartType === 'wave' && (
                <svg viewBox="0 0 200 60" style={{ width: '100%', height: '100%' }}>
                  <path 
                    d="M0,40 Q50,20 100,30 Q150,10 200,25" 
                    stroke="rgba(255,255,255,0.6)" 
                    strokeWidth="3" 
                    fill="none" 
                  />
                  <path 
                    d="M0,50 Q50,30 100,40 Q150,20 200,35" 
                    stroke="rgba(255,255,255,0.4)" 
                    strokeWidth="2" 
                    fill="none" 
                  />
                </svg>
              )}
              
              {stat.chartType === 'bars' && (
                <svg viewBox="0 0 200 60" style={{ width: '100%', height: '100%' }}>
                  {[...Array(12)].map((_, i) => (
                    <rect 
                      key={i}
                      x={i * 16 + 10} 
                      y={60 - (Math.random() * 40 + 10)} 
                      width="12" 
                      height={Math.random() * 40 + 10}
                      fill="rgba(255,255,255,0.5)"
                      rx="2"
                    />
                  ))}
                </svg>
              )}
              
              {stat.chartType === 'donut' && (
                <svg viewBox="0 0 200 60" style={{ width: '100%', height: '100%' }}>
                  <circle 
                    cx="170" 
                    cy="30" 
                    r="25" 
                    fill="none" 
                    stroke="rgba(255,255,255,0.3)" 
                    strokeWidth="8"
                  />
                  <circle 
                    cx="170" 
                    cy="30" 
                    r="25" 
                    fill="none" 
                    stroke="rgba(76,222,128,0.8)" 
                    strokeWidth="8"
                    strokeDasharray="60 100"
                    strokeDashoffset="25"
                    transform="rotate(-90 170 30)"
                  />
                </svg>
              )}
              
              {stat.chartType === 'area' && (
                <svg viewBox="0 0 200 60" style={{ width: '100%', height: '100%' }}>
                  <path 
                    d="M0,45 Q50,25 100,35 Q150,15 200,30 L200,60 L0,60 Z" 
                    fill="rgba(255,255,255,0.2)" 
                  />
                  <path 
                    d="M0,45 Q50,25 100,35 Q150,15 200,30" 
                    stroke="rgba(255,255,255,0.6)" 
                    strokeWidth="2" 
                    fill="none" 
                  />
                </svg>
              )}
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

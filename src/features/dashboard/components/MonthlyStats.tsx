import { Card } from 'antd';
import { Area } from '@ant-design/plots';

const monthlyData = [
  { month: 'Jan', propertiesSold: 180, newDevelopers: 45 },
  { month: 'Feb', propertiesSold: 220, newDevelopers: 52 },
  { month: 'Mar', propertiesSold: 190, newDevelopers: 38 },
  { month: 'Apr', propertiesSold: 280, newDevelopers: 65 },
  { month: 'May', propertiesSold: 320, newDevelopers: 78 },
  { month: 'Jun', propertiesSold: 250, newDevelopers: 89 },
];

export const MonthlyStats = () => {
  const config = {
    data: monthlyData,
    xField: 'month',
    yField: 'propertiesSold',
    smooth: true,
    color: '#7a41f7',
    areaStyle: {
      fill: 'l(270) 0:#7a41f7 0.5:#7a41f7 1:#ffffff',
      fillOpacity: 0.3,
    },
    line: {
      size: 3,
    },
    point: {
      size: 4,
      shape: 'circle',
      style: {
        fill: '#7a41f7',
        stroke: '#ffffff',
        lineWidth: 2,
      },
    },
    xAxis: {
      grid: {
        line: {
          style: {
            stroke: '#f3f4f6',
            lineWidth: 1,
          },
        },
      },
    },
    yAxis: {
      grid: {
        line: {
          style: {
            stroke: '#f3f4f6',
            lineWidth: 1,
          },
        },
      },
    },
  };

  return (
    <Card 
      title={<span className="pm-card-title">Monthly Stats</span>}
      bordered={false}
      style={{ boxShadow: '0px 0px 14px 0px #0000000A' }}
    >
      <div style={{ height: 200, marginBottom: 16 }}>
        <Area {...config} height={200} />
      </div>
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: '#7a41f7' }} />
            <span style={{ color: '#6b7280' }}>Properties Sold</span>
          </div>
          <span style={{ fontWeight: 600, color: '#111827' }}>250</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: '#00e498' }} />
            <span style={{ color: '#6b7280' }}>New Developers</span>
          </div>
          <span style={{ fontWeight: 600, color: '#00e498' }}>+89</span>
        </div>
      </div>
    </Card>
  );
};

export default MonthlyStats;










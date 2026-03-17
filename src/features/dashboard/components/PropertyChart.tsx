import { Card } from 'antd';
import { Pie } from '@ant-design/plots';

const chartData = [
  { name: 'Dubai Marina', value: 3400 },
  { name: 'Business Bay', value: 2400 },
  { name: 'JVC', value: 4000 },
  { name: 'Downtown Dubai', value: 1800 },
  { name: 'Palm Jumeirah', value: 3000 },
  { name: 'Al Barsha', value: 3600 },
  { name: 'International City', value: 2000 },
  { name: 'Bur Dubai', value: 2800 },
  { name: 'Al Reem Island', value: 2200 },
  { name: 'Khalifa City', value: 3200 },
  { name: 'Al Raha Beach', value: 2600 },
  { name: 'Others', value: 1400 },
];

export const PropertyChart = () => {
  const config = {
    data: chartData,
    angleField: 'value',
    colorField: 'name',
    radius: 0.8,
    color: [
      '#6366F1', '#22C55E', '#06B6D4', '#F59E0B',
      '#EC4899', '#8B5CF6', '#14B8A6', '#F97316',
      '#3B82F6', '#84CC16', '#E11D48', '#A855F7',
    ],
    label: {
      type: 'inner',
      offset: '-30%',
      content: '{percentage}',
      style: {
        fontSize: 14,
        fill: '#fff',
        fontWeight: 'bold',
      },
    },
    interactions: [
      { type: 'element-active' },
    ],
    legend: {
      position: 'bottom' as const,
      flipPage: false,
      itemName: {
        style: { fontSize: 12, fill: '#555' },
      },
    },
    tooltip: {
      formatter: (datum: any) => {
        return {
          name: datum.name,
          value: `${datum.value.toLocaleString()} properties`,
        };
      },
    },
    animation: {
      appear: {
        animation: 'grow-in-xy',
        duration: 1000,
      },
    },
  };

  return (
    <Card
      title={
        <span style={{ fontSize: '16px', fontWeight: 600, color: '#333' }}>
          Property Distribution by Area
        </span>
      }
      bordered={false}
      style={{
        boxShadow: '0px 2px 10px rgba(0,0,0,0.05)',
        borderRadius: '12px',
      }}
    >
      <div style={{ height: '450px', width: '100%' }}>
        <Pie {...config} height={450} />
      </div>
    </Card>
  );
};

export default PropertyChart;








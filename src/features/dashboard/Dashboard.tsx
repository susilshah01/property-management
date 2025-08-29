import { Card, Col, Row, Divider } from 'antd';
import { Column, Bar } from '@ant-design/plots';
import { Table, Avatar, Tag, List, Pagination, Space, Button, Input, DatePicker, Select } from 'antd';

const Dashboard = () => {
  const downloadsData = [
    { project: 'Palm Vista Residences', value: 3200 },
    { project: 'Azure Heights', value: 2400 },
    { project: 'Suncrest Villas', value: 3600 },
    { project: 'Maple Grove Estate', value: 1200 },
    { project: 'Harborview Towers', value: 1800 },
    { project: 'Skyline Residences', value: 3400 },
    { project: 'Marina Edge Towers', value: 2100 },
    { project: 'The Sterling Gate', value: 2600 }
  ];

  const funnelData = [
    { name: 'Azure Heights', Inquiry: 52, Contacted: 161, Visit: 82 },
    { name: 'Palm Vista Residences', Inquiry: 152, Contacted: 74, Visit: 267 },
    { name: 'Crescent Horizon', Inquiry: 40, Contacted: 504, Visit: 35 },
    { name: 'Marina Edge Towers', Inquiry: 147, Contacted: 89, Visit: 154 },
    { name: 'The Sterling Gate', Inquiry: 84, Contacted: 99, Visit: 108 }
  ];

  const stacked = funnelData
    .flatMap((d) => [
      { project: d.name, stage: 'Inquiry', value: d.Inquiry },
      { project: d.name, stage: 'Contacted', value: d.Contacted },
      { project: d.name, stage: 'Project Visit', value: d.Visit }
    ]);

  return (
    <div>
      <Row gutter={16}>
        <Col span={6}>
          <Card className="pm-kpi-card pm-kpi-blue" bordered={false} bodyStyle={{ padding: 16 }}>
            <div className="pm-kpi-title">Total Projects</div>
            <div className="pm-kpi-value">32</div>
            <div className="pm-kpi-change">+12.02%</div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="pm-kpi-card pm-kpi-green" bordered={false} bodyStyle={{ padding: 16 }}>
            <div className="pm-kpi-title">Active Projects</div>
            <div className="pm-kpi-value">21</div>
            <div className="pm-kpi-change">+14.80%</div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="pm-kpi-card pm-kpi-violet" bordered={false} bodyStyle={{ padding: 16 }}>
            <div className="pm-kpi-title">Pending Projects</div>
            <div className="pm-kpi-value">4</div>
            <div className="pm-kpi-change">-23.05%</div>
          </Card>
        </Col>
        <Col span={6}>
          <Card className="pm-kpi-card pm-kpi-pink" bordered={false} bodyStyle={{ padding: 16 }}>
            <div className="pm-kpi-title">Inactive Projects</div>
            <div className="pm-kpi-value">7</div>
            <div className="pm-kpi-change">-60.15%</div>
          </Card>
        </Col>
      </Row>
      <Divider />
      <Card title={<span className="pm-card-title">Lead Funnel per Project</span>} style={{ marginBottom: 16 }} extra={
        <Space>
          <span>Sort by:</span>
          <Select size="small" defaultValue="Newest Projects" options={[{value:'Newest Projects', label:'Newest Projects'}]} />
        </Space>
      }>
        <Space style={{ marginBottom: 16 }} size={12}>
          <span>From:</span>
          <DatePicker size="small" />
          <span>To:</span>
          <DatePicker size="small" />
          <Input.Search size="small" placeholder="Search" style={{ width: 160 }} />
          <Button size="small" type="primary">Search</Button>
        </Space>
        <Bar
          data={stacked}
          xField="value"
          yField="project"
          seriesField="stage"
          isStack
          legend={{ position: 'bottom' }}
          color={[ '#45c13d', '#2b66ff', '#b22be2' ]}
        />
      </Card>
      <Card title={<span className="pm-card-title">Project Catalogue Downloads</span>} extra={
        <Space>
          <span>Sort by:</span>
          <Select size="small" defaultValue="Newest Projects" options={[{value:'Newest Projects', label:'Newest Projects'}]} />
        </Space>
      }>
        <Space style={{ marginBottom: 16 }} size={12}>
          <span>From:</span>
          <DatePicker size="small" />
          <span>To:</span>
          <DatePicker size="small" />
          <Input.Search size="small" placeholder="Search" style={{ width: 160 }} />
          <Button size="small" type="primary">Search</Button>
        </Space>
        <Column
          data={downloadsData}
          xField="project"
          yField="value"
          color="#7A41F7"
          xAxis={{ label: { autoHide: true, autoRotate: false } }}
        />
      </Card>
      <Divider />
      <Row gutter={16}>
        <Col span={24}>
          <Card title={<span className="pm-card-title">Top Performing Projects</span>} extra={<Button type="link">View All</Button>}>
            <Table
              pagination={{ pageSize: 5, position: ['bottomCenter'] }}
              dataSource={Array.from({ length: 5 }).map((_, i) => ({
                key: i,
                image: `https://picsum.photos/seed/p${i}/60/40`,
                name: ['Azure Heights','Palm Vista Residences','Crescent Horizon','Marina Edge Towers','The Sterling Gate'][i],
                location: ['Damac Hills','Palm Jumeirah','Deira','Emirates Hills','Sheikh Zayed Road'][i],
                type: ['Apartment','Apartment','Villa','Villa','Villa'][i],
                handover: ['June 2027','April 2028','June 2027','April 2028','June 2027'][i],
                views: [5854,6408,5854,781,4057][i],
                leads: [504,791,1084,405,807][i]
              }))}
              columns={[
                { title: 'Image', dataIndex: 'image', render: (src) => <Avatar shape="square" size={48} src={src} /> },
                { title: 'Project Name', dataIndex: 'name' },
                { title: 'Location', dataIndex: 'location' },
                { title: 'Project Type', dataIndex: 'type' },
                { title: 'Handover Date', dataIndex: 'handover' },
                { title: 'Project Views', dataIndex: 'views' },
                { title: 'Leads', dataIndex: 'leads', render: (v) => <Tag color="purple">{v}</Tag> }
              ]}
            />
          </Card>
        </Col>
      </Row>
      <Divider />
      <Card title={<span className="pm-card-title">Recent Inquiries</span>} extra={<Button type="link">View All</Button>}>
        <List
          dataSource={Array.from({ length: 5 }).map((_, i) => ({
            name: ['Sarah Al Mansoori','Fatima Noor','Sarah Al Mansoori','Liam Patel','James Carter'][i],
            text: [
              "Hello, I'm interested in the 2-bedroom apartment in Dubai Marina. Is it still available?",
              "What's the monthly rent for the Palm Jumeirah studio? Can it be furnished?",
              "Hello, I'm interested in the 2-bedroom apartment in Dubai Marina. Is it still available?",
              'Is there parking included with the apartment in Downtown Dubai?',
              "I'm relocating to Dubai next month. Is the property near schools or metro access?"
            ][i]
          }))}
          renderItem={(item) => (
            <List.Item actions={[<span style={{ width: 60, textAlign: 'right', color: '#9aa4b2' }}>8:30 AM</span>] }>
              <List.Item.Meta title={item.name} description={item.text} />
              <span style={{ width: 8, height: 8, background: '#7A41F7', borderRadius: 9999, display: 'inline-block' }} />
            </List.Item>
          )}
        />
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Pagination defaultCurrent={3} total={65} pageSize={10} showSizeChanger={false} />
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;



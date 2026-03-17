import { Card, Row, Col, Statistic } from 'antd';

const SuperadminDashboard = () => {
  return (
    <div>
      <Row gutter={16}>
        <Col span={6}><Card><Statistic title="Organizations" value={12} /></Card></Col>
        <Col span={6}><Card><Statistic title="Developers" value={48} /></Card></Col>
        <Col span={6}><Card><Statistic title="Customers" value={1200} /></Card></Col>
        <Col span={6}><Card><Statistic title="Monthly Revenue" prefix="$" value={274000} /></Card></Col>
      </Row>
      <Card style={{ marginTop: 16 }} title="System Health">
        <div style={{ height: 200, display: 'grid', placeItems: 'center', color: '#9aa4b2' }}>
          Charts and metrics for superadmin can be added here.
        </div>
      </Card>
    </div>
  );
};

export default SuperadminDashboard;










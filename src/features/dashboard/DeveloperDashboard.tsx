import { StatsCards } from './components/StatsCards';
import { PropertyChart } from './components/PropertyChart';
import { PendingApprovals } from './components/PendingApprovals';
import { MonthlyStats } from './components/MonthlyStats';
import { RecentComplaints } from './components/RecentComplaints';
import { Row, Col } from 'antd';

const DeveloperDashboard = () => {
  return (
    <div className="pm-content" style={{ padding: 0 }}>
      <StatsCards />
      <div style={{ height: 16 }} />
      <PropertyChart />
      <div style={{ height: 16 }} />
      <PendingApprovals />
      <div style={{ height: 16 }} />
      <Row gutter={16}>
        <Col xs={24} lg={12}>
          <MonthlyStats />
        </Col>
        <Col xs={24} lg={12}>
          <RecentComplaints />
        </Col>
      </Row>
    </div>
  );
};

export default DeveloperDashboard;



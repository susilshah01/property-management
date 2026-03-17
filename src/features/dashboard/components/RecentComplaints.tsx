import { Card, Button } from 'antd';

export const RecentComplaints = () => {
  return (
    <Card 
      title={<span className="pm-card-title">Recent Complains & Flags</span>} 
      extra={<Button type="link">View All</Button>}
      bordered={false}
      style={{ boxShadow: '0px 0px 14px 0px #0000000A' }}
    >
      <div style={{ display: 'flex', gap: 16 }}>
        <img src="https://picsum.photos/seed/room/160/120" alt="Property" style={{ width: 80, height: 80, borderRadius: 8, objectFit: 'cover' }} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 14 }}>
            <div><span style={{ color: '#6b7280' }}>Property Type:</span> <span style={{ marginLeft: 8, fontWeight: 500, color: '#111827' }}>Apartment</span></div>
            <div><span style={{ color: '#6b7280' }}>Reported by:</span> <span style={{ marginLeft: 8, fontWeight: 500, color: '#111827' }}>James Brown</span></div>
            <div><span style={{ color: '#6b7280' }}>Reason:</span> <span style={{ marginLeft: 8, fontWeight: 500, color: '#111827' }}>Scam</span></div>
            <div><span style={{ color: '#6b7280' }}>Date Submitted:</span> <span style={{ marginLeft: 8, fontWeight: 500, color: '#111827' }}>2025-07-10</span></div>
            <div><span style={{ color: '#6b7280' }}>Developer Name:</span> <span style={{ marginLeft: 8, fontWeight: 500, color: '#111827' }}>XYZ</span></div>
            <div><span style={{ color: '#6b7280' }}>Status:</span> <span style={{ marginLeft: 8, fontWeight: 500, color: '#111827' }}>New</span></div>
          </div>
          <div style={{ marginTop: 8 }}>
            <span style={{ color: '#6b7280' }}>Description:</span>
            <p style={{ color: '#111827', marginTop: 4 }}>
              "The property images are misleading — the actual unit..."
            </p>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, paddingTop: 16 }}>
        <div style={{ width: 8, height: 8, borderRadius: 9999, background: '#7a41f7' }} />
        <div style={{ width: 8, height: 8, borderRadius: 9999, background: '#d1d5db' }} />
        <div style={{ width: 8, height: 8, borderRadius: 9999, background: '#d1d5db' }} />
        <div style={{ width: 8, height: 8, borderRadius: 9999, background: '#d1d5db' }} />
      </div>
      <div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid #f3f4f6', textAlign: 'center', fontSize: 12, color: '#9ca3af' }}>
        Copyright 2025© <span style={{ color: '#7a41f7' }}>Propmap</span> All Rights Reserved.
      </div>
    </Card>
  );
};

export default RecentComplaints;










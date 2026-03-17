import { Card, Table, Button, Avatar, Pagination } from 'antd';

const properties = [
  { image: 'https://picsum.photos/seed/a/120/80', name: '1 BR Apartment for Sale', location: 'Damac Hills', type: 'Apartment', developer: 'Emaar Properties', date: '2025-01-12', price: '$2,999,999' },
  { image: 'https://picsum.photos/seed/b/120/80', name: '3 BR Apartment for Sale', location: 'Palm Jumeirah', type: 'Apartment', developer: 'DAMAC Properties', date: '2025-04-17', price: '$3,909,000' },
  { image: 'https://picsum.photos/seed/c/120/80', name: 'Villa for Sale', location: 'Deira', type: 'Villa', developer: 'Nakheel', date: '2025-01-28', price: '$5,000,000' },
  { image: 'https://picsum.photos/seed/d/120/80', name: 'Villa for Sale', location: 'Emirates Hills', type: 'Villa', developer: 'Dubai Properties', date: '2024-09-01', price: '$3,999,999' },
  { image: 'https://picsum.photos/seed/e/120/80', name: '2 BR Apartment for Sale', location: 'Sheikh Zayed Road', type: 'Studio', developer: 'Sobha Realty', date: '2024-12-29', price: '$1,500,000' }
];

export const PendingApprovals = () => {
  return (
    <Card 
      title={<span className="pm-card-title">Properties Pending Approval</span>} 
      extra={<Button type="link">View All</Button>}
      bordered={false}
      style={{ boxShadow: '0px 0px 14px 0px #0000000A' }}
    >
      <Table
        rowKey={(r) => r.name}
        pagination={false}
        dataSource={properties}
        columns={[
          { title: 'Image', dataIndex: 'image', render: (src) => <Avatar shape="square" size={48} src={src} /> },
          { title: 'Property Name', dataIndex: 'name' },
          { title: 'Location', dataIndex: 'location' },
          { title: 'Property Type', dataIndex: 'type' },
          { title: 'Developer Name', dataIndex: 'developer' },
          { title: 'Submission Date', dataIndex: 'date' },
          { title: 'Price', dataIndex: 'price' }
        ]}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16 }}>
        <span style={{ color: '#6b7280' }}>Showing 1 to 5 of 65 entries</span>
        <Pagination defaultCurrent={1} total={120} pageSize={10} showSizeChanger={false} />
      </div>
    </Card>
  );
};

export default PendingApprovals;










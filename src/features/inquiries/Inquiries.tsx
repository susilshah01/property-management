import { Card, List, Segmented } from 'antd';
import { useState } from 'react';

const data = Array.from({ length: 10 }).map((_, i) => ({
  title: 'Sarah Al Mansoori',
  description:
    "Hello, I'm interested in the 2-bedroom apartment in Dubai Marina. Is it still available?",
  time: '8:30 AM',
  key: i
}));

const Inquiries = () => {
  const [tab, setTab] = useState<'All' | 'Responded' | 'Pending'>('All');
  return (
    <Card title="Inquiries" extra={<Segmented value={tab} onChange={(v) => setTab(v as any)} options={["All","Responded","Pending"]} /> }>
      <List
        itemLayout="vertical"
        dataSource={data}
        renderItem={(item) => (
          <List.Item>
            <List.Item.Meta title={item.title} description={item.description} />
            {item.time}
          </List.Item>
        )}
      />
    </Card>
  );
};

export default Inquiries;



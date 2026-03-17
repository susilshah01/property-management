import { Drawer, Form, Input, Select, Space, Button, DatePicker, InputNumber } from 'antd';
import { useState } from 'react';

export type Filters = {
  type?: string;
  status?: string;
  location?: string;
  handover?: string;
  priceMin?: number;
  priceMax?: number;
  sizeMin?: number;
  sizeMax?: number;
  furnishing?: string;
};

export const ProjectsFilters = ({ onApply }: { onApply: (f: Filters) => void }) => {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm<Filters>();
  return (
    <>
      <Button onClick={() => setOpen(true)}>Filters</Button>
      <Drawer title="Filters" open={open} onClose={() => setOpen(false)} width={420}>
        <Form form={form} layout="vertical" onFinish={(v) => { onApply(v); setOpen(false); }}>
          <Form.Item name="type" label="Property Type"><Select allowClear options={[{value:'Apartment'},{value:'Villa'}]} /></Form.Item>
          <Form.Item name="status" label="Status"><Select allowClear options={[{value:'Active'},{value:'Pending'}]} /></Form.Item>
          <Form.Item name="location" label="Location"><Input placeholder="Enter the property location" /></Form.Item>
          <Form.Item name="handover" label="Handover Date"><DatePicker picker="month" style={{width:'100%'}} /></Form.Item>
          <Space.Compact block>
            <Form.Item name="priceMin" label="Price per Sq Ft Min"><InputNumber style={{width:'100%'}} /></Form.Item>
            <Form.Item name="priceMax" label="Max"><InputNumber style={{width:'100%'}} /></Form.Item>
          </Space.Compact>
          <Space.Compact block>
            <Form.Item name="sizeMin" label="Unit Size Min"><InputNumber style={{width:'100%'}} /></Form.Item>
            <Form.Item name="sizeMax" label="Max"><InputNumber style={{width:'100%'}} /></Form.Item>
          </Space.Compact>
          <Form.Item name="furnishing" label="Furnishing"><Select allowClear options={[{value:'Furnished'},{value:'Unfurnished'}]} /></Form.Item>
          <Space>
            <Button onClick={() => form.resetFields()}>Cancel</Button>
            <Button type="primary" htmlType="submit">Filter</Button>
          </Space>
        </Form>
      </Drawer>
    </>
  );
};










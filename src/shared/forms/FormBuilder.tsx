import { Form, Input, InputNumber, Row, Col } from 'antd';
import { ReactNode } from 'react';

type BaseField<T> = {
  name: keyof T & string;
  label: string;
  rules?: any[];
  col?: number; // 1-24
};

type Field<T> =
  | (BaseField<T> & { type: 'input' | 'textarea' })
  | (BaseField<T> & { type: 'number' });

export type FormSchema<T extends object> = Field<T>[];

export const FormBuilder = <T extends object,>({
  schema,
  onSubmit,
  footer
}: {
  schema: FormSchema<T>;
  onSubmit: (values: T) => void;
  footer?: ReactNode;
}) => {
  return (
    <Form<T> layout="vertical" onFinish={onSubmit}>
      <Row gutter={16}>
        {schema.map((f) => (
          <Col key={f.name} span={f.col ?? 24}>
            <Form.Item<T> name={f.name as any} label={f.label} rules={f.rules}>
              {f.type === 'input' && <Input />}
              {f.type === 'textarea' && <Input.TextArea rows={4} />}
              {f.type === 'number' && <InputNumber style={{ width: '100%' }} />}
            </Form.Item>
          </Col>
        ))}
      </Row>
      {footer}
    </Form>
  );
};



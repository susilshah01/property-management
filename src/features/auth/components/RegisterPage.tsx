import React, { useState } from 'react';
import { Form, Input, Button, Select, Typography, Row, Col, Card } from 'antd';
import { EyeInvisibleOutlined, EyeTwoTone, DownOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';

const { Title, Text } = Typography;
const { Option } = Select;

interface RegisterFormData {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export const RegisterPage: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('ENG');

  const onFinish = async (values: RegisterFormData) => {
    setLoading(true);
    try {
      // TODO: Implement registration API call
      console.log('Registration data:', values);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const phonePrefix = (
    <Form.Item name="phonePrefix" noStyle initialValue="+971">
      <Select style={{ width: 80 }}>
        <Option value="+971">
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ 
              display: 'inline-block', 
              width: '16px', 
              height: '12px', 
              background: 'linear-gradient(to bottom, #00732f 33%, #ffffff 33%, #ffffff 66%, #ce1126 66%)',
              marginRight: '4px'
            }}></span>
            +971
          </div>
        </Option>
      </Select>
    </Form.Item>
  );

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex',
      background: '#f5f5f5'
    }}>
      {/* Left Side - Form */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        background: '#ffffff',
        position: 'relative'
      }}>
        {/* Header */}
        <div style={{ 
          padding: '24px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Logo */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center',
            fontSize: '24px',
            fontWeight: 'bold'
          }}>
            <span style={{ 
              color: '#8b5cf6',
              marginRight: '4px'
            }}>P</span>
            <span style={{ 
              color: '#ec4899'
            }}>M</span>
          </div>

          {/* Language Selector */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            padding: '8px 12px',
            cursor: 'pointer'
          }}>
            <img 
              src="https://flagcdn.com/gb.svg" 
              alt="UK" 
              width={20} 
              height={14} 
              style={{ marginRight: 8, borderRadius: 2 }}
            />
            <Text style={{ fontSize: '14px', fontWeight: '500', marginRight: 8 }}>ENG</Text>
            <DownOutlined style={{ fontSize: '12px', color: '#6b7280' }} />
          </div>
        </div>

        {/* Form Container */}
        <div style={{ 
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 40px'
        }}>
          <div style={{ width: '100%', maxWidth: '400px' }}>
            <div style={{ marginBottom: '40px', textAlign: 'left' }}>
              <Title level={2} style={{ 
                color: '#1f2937',
                fontSize: '32px',
                fontWeight: '600',
                marginBottom: '8px',
                lineHeight: '1.2'
              }}>
                Create Your Developer Account
              </Title>
              <Text style={{ 
                color: '#6b7280',
                fontSize: '16px',
                lineHeight: '1.5'
              }}>
                Join the platform to grow your real estate business with ease.
              </Text>
            </div>

            <Form
              form={form}
              layout="vertical"
              onFinish={onFinish}
              size="large"
              requiredMark={false}
            >
              <Form.Item
                name="fullName"
                rules={[
                  { required: true, message: 'Please enter your full name' },
                  { min: 2, message: 'Name must be at least 2 characters' }
                ]}
              >
                <Input
                  placeholder="Full Name"
                  style={{
                    height: '50px',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    fontSize: '16px'
                  }}
                />
              </Form.Item>

              <Form.Item
                name="email"
                rules={[
                  { required: true, message: 'Please enter your email' },
                  { type: 'email', message: 'Please enter a valid email' }
                ]}
              >
                <Input
                  placeholder="Email"
                  style={{
                    height: '50px',
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    fontSize: '16px'
                  }}
                />
              </Form.Item>

              <Form.Item
                name="phone"
                rules={[
                  { required: true, message: 'Please enter your phone number' },
                  { pattern: /^\d{9}$/, message: 'Please enter a valid 9-digit phone number' }
                ]}
              >
                <Input
                  addonBefore={phonePrefix}
                  placeholder="Phone Number"
                  style={{
                    height: '50px',
                    borderRadius: '8px',
                    fontSize: '16px'
                  }}
                  size="large"
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[
                  { required: true, message: 'Please enter your password' },
                  { min: 8, message: 'Password must be at least 8 characters' },
                  {
                    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                    message: 'Password must contain uppercase, lowercase and number'
                  }
                ]}
              >
                <Input.Password
                  placeholder="Password"
                  iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                  style={{
                    height: '50px',
                    borderRadius: '8px',
                    fontSize: '16px'
                  }}
                />
              </Form.Item>

              <Form.Item
                name="confirmPassword"
                dependencies={['password']}
                rules={[
                  { required: true, message: 'Please confirm your password' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('Passwords do not match'));
                    },
                  }),
                ]}
              >
                <Input.Password
                  placeholder="Confirm Password"
                  iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                  style={{
                    height: '50px',
                    borderRadius: '8px',
                    fontSize: '16px'
                  }}
                />
              </Form.Item>

              <Form.Item style={{ marginTop: '32px', marginBottom: '24px' }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                  style={{
                    width: '100%',
                    height: '50px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
                    border: 'none',
                    fontSize: '16px',
                    fontWeight: '600',
                    boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)'
                  }}
                >
                  Create an Account
                </Button>
              </Form.Item>

              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <Text style={{ color: '#6b7280', fontSize: '14px' }}>
                  Already have an account?{' '}
                  <Link 
                    to="/login" 
                    style={{ 
                      color: '#8b5cf6', 
                      textDecoration: 'none',
                      fontWeight: '500'
                    }}
                  >
                    Login
                  </Link>
                </Text>
              </div>
            </Form>
          </div>
        </div>
      </div>

      {/* Right Side - Image */}
      <div style={{ 
        flex: 1,
        background: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=1200&fit=crop&crop=center')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center'
      }}>
        {/* EMAAR watermark */}
        <div style={{
          position: 'absolute',
          bottom: '40px',
          color: 'rgba(255, 255, 255, 0.8)',
          fontSize: '14px',
          fontWeight: '500',
          letterSpacing: '2px'
        }}>
          EMAAR
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;

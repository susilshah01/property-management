import React, { useState } from 'react';
import { Form, Input, Button, Typography, Select, Row, Col } from 'antd';
import { EyeInvisibleOutlined, EyeTwoTone, DownOutlined } from '@ant-design/icons';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../app/auth/useAuth';
import { Role } from '../../app/auth/roles';

const { Title, Text, Link } = Typography;
const { Option } = Select;

interface LoginFormData {
  email: string;
  password: string;
}

const LoginPage: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (values: LoginFormData) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, set role based on email
      let role = Role.Developer;
      if (values.email.includes('admin')) {
        role = Role.Superadmin;
      } else if (values.email.includes('customer')) {
        role = Role.Customer;
      }
      
      // Use the login method from auth context
      login(values.email, role);
      navigate('/dashboard');
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      <Row style={{ width: '100%', minHeight: '100vh' }} gutter={0}>
        {/* Left side - Login Form */}
        <Col xs={24} lg={12} style={{ 
          background: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          padding: '0'
        }}>
          {/* Header with Logo and Language Selector */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '24px 48px',
            borderBottom: 'none'
          }}>
            {/* Logo */}
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #7A41F7 0%, #E91E63 100%)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Text style={{ 
                fontSize: '20px', 
                fontWeight: 'bold', 
                color: 'white' 
              }}>
                PM
              </Text>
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

          {/* Main Content */}
          <div style={{ 
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 48px'
          }}>
            <div style={{ width: '100%', maxWidth: '400px' }}>
              {/* Welcome Text */}
              <div style={{ marginBottom: '48px', textAlign: 'left' }}>
                <Title level={1} style={{ 
                  marginBottom: '12px', 
                  color: '#111827',
                  fontSize: '32px',
                  fontWeight: '700'
                }}>
                  Welcome Back, Developer!
                </Title>
                <Text style={{ 
                  fontSize: '16px',
                  color: '#6b7280',
                  lineHeight: '1.5'
                }}>
                  Manage your property listings, and track inquiries
                </Text>
              </div>

              {/* Login Form */}
              <Form
                form={form}
                layout="vertical"
                onFinish={handleLogin}
                autoComplete="off"
              >
                <Form.Item
                  name="email"
                  rules={[
                    { required: true, message: 'Please enter your email!' },
                    { type: 'email', message: 'Please enter a valid email!' }
                  ]}
                  style={{ marginBottom: '24px' }}
                >
                  <Input
                    placeholder="Email"
                    size="large"
                    style={{ 
                      height: '48px',
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb',
                      fontSize: '16px'
                    }}
                  />
                </Form.Item>

                <Form.Item
                  name="password"
                  rules={[
                    { required: true, message: 'Please enter your password!' },
                    { min: 6, message: 'Password must be at least 6 characters!' }
                  ]}
                  style={{ marginBottom: '16px' }}
                >
                  <Input.Password
                    placeholder="Password"
                    size="large"
                    style={{ 
                      height: '48px',
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb',
                      fontSize: '16px'
                    }}
                    iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                  />
                </Form.Item>

                <div style={{ textAlign: 'right', marginBottom: '32px' }}>
                  <Link href="#" style={{ 
                    fontSize: '14px',
                    color: '#6b7280',
                    textDecoration: 'underline'
                  }}>
                    Forgot password?
                  </Link>
                </div>

                <Form.Item style={{ marginBottom: '24px' }}>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    loading={loading}
                    block
                    style={{ 
                      height: '48px',
                      borderRadius: '8px',
                      fontSize: '16px',
                      fontWeight: '600',
                      background: '#7A41F7',
                      border: 'none'
                    }}
                  >
                    Login
                  </Button>
                </Form.Item>

                <div style={{ textAlign: 'center' }}>
                  <Text style={{ fontSize: '14px', color: '#6b7280' }}>
                    Don't have an account?{' '}
                    <RouterLink to="/register" style={{ 
                      color: '#7A41F7',
                      fontWeight: '500',
                      textDecoration: 'none'
                    }}>
                      Registration request
                    </RouterLink>
                  </Text>
                </div>
              </Form>
            </div>
          </div>
        </Col>

        {/* Right side - Hero Image */}
        <Col xs={0} lg={12} style={{ 
          background: `url('https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80') center/cover`,
          minHeight: '100vh',
          position: 'relative'
        }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,0,0,0.2)'
          }} />
          {/* EMAAR watermark */}
          <div style={{
            position: 'absolute',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
            color: 'white',
            fontSize: '18px',
            fontWeight: '600',
            letterSpacing: '2px'
          }}>
            EMAAR
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default LoginPage;

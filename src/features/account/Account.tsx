import React, { useState } from 'react';
import { Card, Avatar, Button, Input } from 'antd';
import { EyeOutlined, EyeInvisibleOutlined } from '@ant-design/icons';
import { useAuth } from '../../app/auth/useAuth';

const Account = () => {
  const { user } = useAuth();
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [accountName, setAccountName] = useState('David Doe');
  const [email, setEmail] = useState('johndoe123@gmail.com');
  const [contact, setContact] = useState('+971 52 849 3721');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleChangeName = () => {
    setIsEditingName(false);
    // Handle name change logic
  };

  const handleChangePassword = () => {
    setIsEditingPassword(false);
    // Handle password change logic
  };

  const handleChangeEmail = () => {
    setIsEditingEmail(false);
    // Handle email change logic
  };

  const handleChangeContact = () => {
    setIsEditingContact(false);
    // Handle contact change logic
  };

  const handleCancelName = () => {
    setIsEditingName(false);
    setAccountName('David Doe');
  };

  const handleCancelEmail = () => {
    setIsEditingEmail(false);
    setEmail('johndoe123@gmail.com');
  };

  const handleCancelContact = () => {
    setIsEditingContact(false);
    setContact('+971 52 849 3721');
  };

  const handleCancelPassword = () => {
    setIsEditingPassword(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div style={{ padding: '24px', background: '#ffffff', minHeight: '100vh' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        {/* Profile Picture Section */}
        <Card style={{ marginBottom: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Avatar
              size={80}
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
              style={{ backgroundColor: '#f3f4f6' }}
            />
            <Button
              type="link"
              style={{ color: '#8b5cf6', fontWeight: '500', padding: 0 }}
            >
              Change Profile Picture
            </Button>
          </div>
        </Card>

        {/* Account Name Section */}
        <Card style={{ marginBottom: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500', color: '#1f2937' }}>
              Account Name
            </h3>
            {!isEditingName && (
              <Button
                type="link"
                onClick={() => setIsEditingName(true)}
                style={{ color: '#8b5cf6', fontWeight: '500', padding: 0 }}
              >
                Edit
              </Button>
            )}
            {isEditingName && (
              <Button
                type="link"
                onClick={handleCancelName}
                style={{ color: '#6b7280', fontWeight: '500', padding: 0 }}
              >
                Cancel
              </Button>
            )}
          </div>
          
          {!isEditingName ? (
            <div style={{ color: '#6b7280', fontSize: '14px' }}>
              {accountName}
            </div>
          ) : (
            <div>
              <Input
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                style={{ marginBottom: '16px' }}
              />
              <Button
                type="primary"
                onClick={handleChangeName}
                style={{
                  background: '#8b5cf6',
                  borderColor: '#8b5cf6',
                  borderRadius: '6px',
                  fontWeight: '500'
                }}
              >
                Change Name
              </Button>
            </div>
          )}
        </Card>

        {/* Email Address Section */}
        <Card style={{ marginBottom: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500', color: '#1f2937' }}>
              Email Address
            </h3>
            {!isEditingEmail && (
              <Button
                type="link"
                onClick={() => setIsEditingEmail(true)}
                style={{ color: '#8b5cf6', fontWeight: '500', padding: 0 }}
              >
                Edit
              </Button>
            )}
            {isEditingEmail && (
              <Button
                type="link"
                onClick={handleCancelEmail}
                style={{ color: '#6b7280', fontWeight: '500', padding: 0 }}
              >
                Cancel
              </Button>
            )}
          </div>
          
          {!isEditingEmail ? (
            <div style={{ color: '#6b7280', fontSize: '14px' }}>
              {email}
            </div>
          ) : (
            <div>
              <Input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ marginBottom: '16px' }}
                placeholder="Enter email address"
              />
              <Button
                type="primary"
                onClick={handleChangeEmail}
                style={{
                  background: '#8b5cf6',
                  borderColor: '#8b5cf6',
                  borderRadius: '6px',
                  fontWeight: '500'
                }}
              >
                Change Email
              </Button>
            </div>
          )}
        </Card>

        {/* Contact Section */}
        <Card style={{ marginBottom: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500', color: '#1f2937' }}>
              Contact
            </h3>
            {!isEditingContact && (
              <Button
                type="link"
                onClick={() => setIsEditingContact(true)}
                style={{ color: '#8b5cf6', fontWeight: '500', padding: 0 }}
              >
                Edit
              </Button>
            )}
            {isEditingContact && (
              <Button
                type="link"
                onClick={handleCancelContact}
                style={{ color: '#6b7280', fontWeight: '500', padding: 0 }}
              >
                Cancel
              </Button>
            )}
          </div>
          
          {!isEditingContact ? (
            <div style={{ color: '#6b7280', fontSize: '14px' }}>
              {contact}
            </div>
          ) : (
            <div>
              <Input
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                style={{ marginBottom: '16px' }}
                placeholder="Enter contact number"
              />
              <Button
                type="primary"
                onClick={handleChangeContact}
                style={{
                  background: '#8b5cf6',
                  borderColor: '#8b5cf6',
                  borderRadius: '6px',
                  fontWeight: '500'
                }}
              >
                Change Contact
              </Button>
            </div>
          )}
        </Card>

        {/* Password Section */}
        <Card style={{ borderRadius: '8px', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '500', color: '#1f2937' }}>
              Password
            </h3>
            {!isEditingPassword && (
              <Button
                type="link"
                onClick={() => setIsEditingPassword(true)}
                style={{ color: '#8b5cf6', fontWeight: '500', padding: 0 }}
              >
                Edit
              </Button>
            )}
            {isEditingPassword && (
              <Button
                type="link"
                onClick={handleCancelPassword}
                style={{ color: '#6b7280', fontWeight: '500', padding: 0 }}
              >
                Cancel
              </Button>
            )}
          </div>
          
          {!isEditingPassword ? (
            <div style={{ color: '#6b7280', fontSize: '14px' }}>
              ••••••
            </div>
          ) : (
            <div>
              <div style={{ marginBottom: '16px' }}>
                <Input.Password
                  placeholder="Current Password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  iconRender={(visible) => (visible ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
                  style={{ marginBottom: '12px' }}
                />
                <Input.Password
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  iconRender={(visible) => (visible ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
                  style={{ marginBottom: '12px' }}
                />
                <Input.Password
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  iconRender={(visible) => (visible ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Button
                  type="primary"
                  onClick={handleChangePassword}
                  style={{
                    background: '#8b5cf6',
                    borderColor: '#8b5cf6',
                    borderRadius: '6px',
                    fontWeight: '500'
                  }}
                >
                  Change Password
                </Button>
                <Button
                  type="link"
                  style={{ color: '#8b5cf6', fontWeight: '500', padding: 0 }}
                >
                  Forgot Password
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>

      <div style={{ 
        textAlign: 'center', 
        marginTop: '24px', 
        color: '#9ca3af', 
        fontSize: '14px' 
      }}>
        Copyright 2025© <span style={{ color: '#8b5cf6' }}>Propmap</span> All Rights Reserved.
      </div>
    </div>
  );
};

export default Account;










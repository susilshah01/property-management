import React, { useState } from 'react';
import { Card, Button, Typography, Image, Row, Col, Tag, Divider, Spin, Alert, Modal } from 'antd';
import { ArrowLeftOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { usePropertyApproval } from '../../shared/hooks/usePropertyApproval';

const { Title, Text, Paragraph } = Typography;

const ViewPropertyApproval: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const {
    approval,
    loading,
    error,
    refetch,
    approveProperty,
    rejectProperty,
    deleteApproval
  } = usePropertyApproval(id || '');

  if (!id) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <Alert
          message="Invalid Property Approval"
          description="No property approval ID provided."
          type="error"
          showIcon
        />
      </div>
    );
  }

  const handleBack = () => {
    navigate('/approvals');
  };

  const handleAccept = async () => {
    setActionLoading('approve');
    try {
      await approveProperty();
      // Optionally refresh data or navigate
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async () => {
    setActionLoading('reject');
    try {
      await rejectProperty();
      // Optionally refresh data or navigate
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = () => {
    Modal.confirm({
      title: 'Delete Property Approval',
      content: 'Are you sure you want to delete this property approval? This action cannot be undone.',
      icon: <ExclamationCircleOutlined />,
      okText: 'Delete',
      okType: 'danger',
      cancelText: 'Cancel',
      onOk: async () => {
        setActionLoading('delete');
        try {
          const success = await deleteApproval();
          if (success) {
            navigate('/approvals');
          }
        } finally {
          setActionLoading(null);
        }
      }
    });
  };

  const handleViewComplaints = () => {
    console.log('View complaints for approval:', id);
    // Navigate to complaints page or open modal
  };

  if (loading) {
    return (
      <div style={{ padding: '24px', textAlign: 'center', minHeight: '100vh' }}>
        <Spin size="large" />
        <div style={{ marginTop: '16px', color: '#6b7280' }}>Loading property approval...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '24px' }}>
        <Alert
          message="Error Loading Property Approval"
          description={error}
          type="error"
          showIcon
          action={
            <Button size="small" onClick={refetch}>
              Retry
            </Button>
          }
        />
      </div>
    );
  }

  if (!approval) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <Alert
          message="Property Approval Not Found"
          description="The requested property approval could not be found."
          type="warning"
          showIcon
        />
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', background: '#fff', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <Button 
          icon={<ArrowLeftOutlined />} 
          onClick={handleBack}
          style={{ 
            border: 'none', 
            boxShadow: 'none', 
            padding: '4px 8px',
            display: 'flex',
            alignItems: 'center',
            color: '#6b7280'
          }}
        >
          Property Approvals / View Approval
        </Button>
      </div>

      <Row gutter={24}>
        {/* Left Column - Main Image */}
        <Col xs={24} lg={12}>
          <Card style={{ marginBottom: '24px', borderRadius: '12px' }} bodyStyle={{ padding: 0 }}>
            <Image
              src={approval.mainImage}
              alt={approval.propertyName}
              style={{ 
                width: '100%', 
                height: '400px', 
                objectFit: 'cover',
                borderRadius: '12px'
              }}
              preview={false}
            />
          </Card>
        </Col>

        {/* Right Column - Property Details */}
        <Col xs={24} lg={12}>
          <Card style={{ borderRadius: '12px' }} bodyStyle={{ padding: '24px' }}>
            <div style={{ marginBottom: '16px' }}>
              <Title level={4} style={{ margin: 0, color: '#374151', fontSize: '18px' }}>
                Property Name
              </Title>
              <Text style={{ fontSize: '16px', color: '#1f2937', fontWeight: '500' }}>
                {approval.propertyName}
              </Text>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <Title level={4} style={{ margin: 0, color: '#374151', fontSize: '18px' }}>
                Location
              </Title>
              <Text style={{ fontSize: '16px', color: '#1f2937' }}>
                {approval.location}
              </Text>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <Title level={4} style={{ margin: 0, color: '#374151', fontSize: '18px' }}>
                Property Type
              </Title>
              <Text style={{ fontSize: '16px', color: '#1f2937' }}>
                {approval.propertyType}
              </Text>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <Title level={4} style={{ margin: 0, color: '#374151', fontSize: '18px' }}>
                Date Submitted
              </Title>
              <Text style={{ fontSize: '16px', color: '#1f2937' }}>
                {new Date(approval.dateSubmitted).toLocaleDateString()}
              </Text>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <Title level={4} style={{ margin: 0, color: '#374151', fontSize: '18px' }}>
                Developer Name
              </Title>
              <Text style={{ fontSize: '16px', color: '#1f2937', fontWeight: '500' }}>
                {approval.developerName}
              </Text>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <Title level={4} style={{ margin: 0, color: '#374151', fontSize: '18px' }}>
                Status
              </Title>
              <Tag 
                color={approval.status === 'approved' ? 'green' : approval.status === 'rejected' ? 'red' : 'orange'} 
                style={{ 
                  fontSize: '14px', 
                  padding: '4px 12px',
                  borderRadius: '6px',
                  marginTop: '4px'
                }}
              >
                {approval.status.charAt(0).toUpperCase() + approval.status.slice(1)}
              </Tag>
            </div>

            {approval.status === 'pending' && (
              <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                <Button 
                  type="primary" 
                  loading={actionLoading === 'approve'}
                  disabled={actionLoading !== null}
                  style={{ 
                    background: '#10b981', 
                    borderColor: '#10b981',
                    borderRadius: '6px',
                    fontWeight: '500'
                  }}
                  onClick={handleAccept}
                >
                  Accept
                </Button>
                <Button 
                  loading={actionLoading === 'reject'}
                  disabled={actionLoading !== null}
                  style={{ 
                    background: '#dc2626',
                    borderColor: '#dc2626',
                    color: 'white',
                    borderRadius: '6px',
                    fontWeight: '500'
                  }}
                  onClick={handleReject}
                >
                  Reject
                </Button>
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
              <Button 
                danger
                loading={actionLoading === 'delete'}
                disabled={actionLoading !== null}
                style={{ 
                  borderRadius: '6px',
                  fontWeight: '500'
                }}
                onClick={handleDelete}
              >
                Delete
              </Button>
            </div>

         
           
          </Card>
        </Col>
      </Row>

      {/* Description Section */}
      <Card style={{ marginTop: '24px', borderRadius: '12px' }} bodyStyle={{ padding: '24px' }}>
        {approval.description && (
          <Paragraph style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.6', margin: 0 }}>
            {approval.description}
          </Paragraph>
        )}
        {approval.additionalDescription && (
          <>
            <br />
            <Paragraph style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.6', margin: 0 }}>
              {approval.additionalDescription}
            </Paragraph>
          </>
        )}
      </Card>

      {/* Amenities Section */}
      {approval.amenities && approval.amenities.length > 0 && (
        <Card 
          title={
            <Title level={4} style={{ margin: 0, color: '#374151', fontSize: '18px' }}>
              Amenities
            </Title>
          }
          style={{ marginTop: '24px', borderRadius: '12px' }} 
          bodyStyle={{ padding: '24px' }}
        >
          <Row gutter={[16, 16]}>
            {approval.amenities.map((amenity, index) => (
              <Col xs={12} sm={8} md={6} key={index}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '16px' }}>{amenity.icon}</span>
                  <Text style={{ fontSize: '14px', color: '#374151' }}>
                    {amenity.name}
                  </Text>
                </div>
              </Col>
            ))}
          </Row>
        </Card>
      )}

      {/* Gallery Section */}
      {approval.galleryImages && approval.galleryImages.length > 0 && (
        <Card style={{ marginTop: '24px', borderRadius: '12px' }} bodyStyle={{ padding: '24px' }}>
          <Row gutter={[12, 12]}>
            {approval.galleryImages.map((image, index) => (
              <Col xs={12} sm={8} md={4} key={index}>
                <Image
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  style={{ 
                    width: '100%', 
                    height: '120px', 
                    objectFit: 'cover',
                    borderRadius: '8px'
                  }}
                  preview={{ mask: false }}
                />
              </Col>
            ))}
          </Row>
        </Card>
      )}

      {/* Map Section */}
      {approval.mapImage && (
        <Card style={{ marginTop: '24px', borderRadius: '12px' }} bodyStyle={{ padding: 0 }}>
          <Image
            src={approval.mapImage}
            alt="Location Map"
            style={{ 
              width: '100%', 
              height: '300px', 
              objectFit: 'cover',
              borderRadius: '12px'
            }}
            preview={false}
          />
        </Card>
      )}
    </div>
  );
};

export default ViewPropertyApproval;

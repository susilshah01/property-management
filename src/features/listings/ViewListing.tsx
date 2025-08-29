import React, { useState } from 'react';
import { Card, Button, Typography, Image, Row, Col, Tag, Divider } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';

const { Title, Text, Paragraph } = Typography;

const ViewListing: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Sample listing data - in real app this would come from API
  const listingData = {
    id: '1',
    propertyName: '1BR Apartment for Sale',
    location: 'Damac Hills',
    propertyType: 'Apartment',
    dateListedFormatted: '2019-10-12',
    price: '$2,500,000',
    status: 'Active',
    mainImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
    description: 'Experience luxury apartment living in this beautifully designed 1-bedroom apartment situated in the heart of Damac Marina. Boasting panoramic sea views and contemporary architecture, this apartment offers the perfect blend of comfort and elegance.',
    additionalDescription: 'The apartment features a fully equipped kitchen, spacious living area, balcony with stunning views, and a private balcony overlooking the marina. Residents enjoy access to premium facilities including a swimming pool, fitness center, and 24-hour security.',
    amenities: [
      { icon: '🏊', name: 'Around the Pool' },
      { icon: '🏃', name: 'Jogging track' },
      { icon: '💪', name: 'Gymnasium' },
      { icon: '🏢', name: 'Great facilities' },
      { icon: '🚗', name: 'Valet parking' },
      { icon: '🔒', name: 'Security' },
      { icon: '🏊‍♂️', name: 'Built-in wardrobes' },
      { icon: '💪', name: 'Study' },
      { icon: '🚿', name: 'Laundry & cleaning' }
    ],
    galleryImages: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop'
    ],
    mapImage: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop'
  };

  const handleBack = () => {
    navigate('/listings');
  };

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
          Listings / View Listing
        </Button>
      </div>

      <Row gutter={24}>
        {/* Left Column - Main Image */}
        <Col xs={24} lg={12}>
          <Card style={{ marginBottom: '24px', borderRadius: '12px' }} bodyStyle={{ padding: 0 }}>
            <Image
              src={listingData.mainImage}
              alt={listingData.propertyName}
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
                {listingData.propertyName}
              </Text>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <Title level={4} style={{ margin: 0, color: '#374151', fontSize: '18px' }}>
                Location
              </Title>
              <Text style={{ fontSize: '16px', color: '#1f2937' }}>
                {listingData.location}
              </Text>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <Title level={4} style={{ margin: 0, color: '#374151', fontSize: '18px' }}>
                Property Type
              </Title>
              <Text style={{ fontSize: '16px', color: '#1f2937' }}>
                {listingData.propertyType}
              </Text>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <Title level={4} style={{ margin: 0, color: '#374151', fontSize: '18px' }}>
                Date Listed
              </Title>
              <Text style={{ fontSize: '16px', color: '#1f2937' }}>
                {listingData.dateListedFormatted}
              </Text>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <Title level={4} style={{ margin: 0, color: '#374151', fontSize: '18px' }}>
                Price
              </Title>
              <Text style={{ fontSize: '16px', color: '#1f2937', fontWeight: '600' }}>
                {listingData.price}
              </Text>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <Title level={4} style={{ margin: 0, color: '#374151', fontSize: '18px' }}>
                Status
              </Title>
              <Tag 
                color="green" 
                style={{ 
                  fontSize: '14px', 
                  padding: '4px 12px',
                  borderRadius: '6px',
                  marginTop: '4px'
                }}
              >
                {listingData.status}
              </Tag>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <Button 
                type="primary" 
                style={{ 
                  background: '#dc2626', 
                  borderColor: '#dc2626',
                  borderRadius: '6px',
                  fontWeight: '500'
                }}
              >
                Inquire
              </Button>
              <Button 
                style={{ 
                  borderColor: '#d1d5db',
                  color: '#6b7280',
                  borderRadius: '6px'
                }}
              >
                View Description
              </Button>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Description Section */}
      <Card style={{ marginTop: '24px', borderRadius: '12px' }} bodyStyle={{ padding: '24px' }}>
        <Paragraph style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.6', margin: 0 }}>
          {listingData.description}
        </Paragraph>
        <br />
        <Paragraph style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.6', margin: 0 }}>
          {listingData.additionalDescription}
        </Paragraph>
      </Card>

      {/* Amenities Section */}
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
          {listingData.amenities.map((amenity, index) => (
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

      {/* Gallery Section */}
      <Card style={{ marginTop: '24px', borderRadius: '12px' }} bodyStyle={{ padding: '24px' }}>
        <Row gutter={[12, 12]}>
          {listingData.galleryImages.map((image, index) => (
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

      {/* Map Section */}
      <Card style={{ marginTop: '24px', borderRadius: '12px' }} bodyStyle={{ padding: 0 }}>
        <Image
          src={listingData.mapImage}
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
    </div>
  );
};

export default ViewListing;

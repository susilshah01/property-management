import { Card, Drawer, Button, Typography, Tabs, Image, Collapse, notification, Modal, Select, Switch } from 'antd';
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { useState } from 'react';

const { Text, Title } = Typography;

type Location = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  title: string;
  description: string;
  image: string;
  developer: string;
  price: string;
  size: string;
  handover: string;
  unitType: string;
  serviceCharge: string;
  furnishing: string;
  resaleAllowed: string;
};

const MapPage = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Location | null>(null);
  const [catalogueDrawerOpen, setCatalogueDrawerOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [selectedCatalogue, setSelectedCatalogue] = useState<string | null>(null);
  
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "AIzaSyCINd30R_oLVf2PvjGXLC0Y7YCFY8e6gvE";

  // Sample property locations data
  const locations: Location[] = [
    {
      id: '1',
      name: 'Rove Home Dubai Marina',
      lat: 25.0772,
      lng: 55.1395,
      title: 'IRTH Group "Rove Home Dubai Marina',
      description: 'Rove Home Dubai Marina is a forthcoming residential development by IRTH Group, in partnership w...',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=400&fit=crop',
      developer: 'BRIT Group',
      price: 'from 3204.89 AED/ft² to 4042.29 AED/ft²',
      size: '402-1,064 sq.ft',
      handover: 'Q4/2027',
      unitType: 'Apartments',
      serviceCharge: '20.00 AED/ft²',
      furnishing: 'Fully Furnished',
      resaleAllowed: '30%'
    },
    {
      id: '2',
      name: 'Downtown Residence',
      lat: 25.1972,
      lng: 55.2744,
      title: 'Emaar Downtown Residence',
      description: 'Luxury apartments in the heart of Downtown Dubai with stunning Burj Khalifa views...',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=400&fit=crop',
      developer: 'Emaar Properties',
      price: 'from 4500.00 AED/ft² to 6200.00 AED/ft²',
      size: '850-2,200 sq.ft',
      handover: 'Q2/2026',
      unitType: 'Apartments',
      serviceCharge: '25.00 AED/ft²',
      furnishing: 'Semi Furnished',
      resaleAllowed: '25%'
    },
    {
      id: '3',
      name: 'Palm Jumeirah Villa',
      lat: 25.1124,
      lng: 55.1390,
      title: 'Luxury Palm Villa Collection',
      description: 'Exclusive beachfront villas on the iconic Palm Jumeirah with private beach access...',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=400&fit=crop',
      developer: 'Nakheel',
      price: 'from 8000.00 AED/ft² to 12000.00 AED/ft²',
      size: '3,500-8,000 sq.ft',
      handover: 'Q1/2025',
      unitType: 'Villas',
      serviceCharge: '15.00 AED/ft²',
      furnishing: 'Fully Furnished',
      resaleAllowed: '40%'
    }
  ];

  const handleMarkerClick = (property: Location) => {
    setSelectedProperty(property);
    setDrawerOpen(true);
  };

  const handleProjectToCatalogue = () => {
    notification.success({
      message: 'Added to Catalog',
      description: 'The property has been added to your catalog successfully',
      placement: 'topRight',
      duration: 4,
      style: {
        backgroundColor: '#f6ffed',
        border: '1px solid #b7eb8f'
      },
      icon: (
        <span style={{ color: '#52c41a', fontSize: '16px' }}>✓</span>
      ),
      btn: (
        <Button 
          type="link" 
          size="small" 
          onClick={() => {
            setCatalogueDrawerOpen(true);
            notification.destroy();
          }}
          style={{ color: '#52c41a', fontWeight: '500' }}
        >
          View Catalog
        </Button>
      )
    });
  };

  const catalogues = [
    {
      id: 'jvc',
      name: 'JVC (Jumeirah Village Circle)',
      properties: [
        { name: 'One Yard "Oak Yard"', color: '#8B5CF6' },
        { name: 'ROKANE "ROKANE G25"', color: '#000' },
        { name: 'BINGHATTI "Binghatti Ruby"', color: '#3B82F6' },
        { name: 'OCTA PROPERTIES "Al Serti Residences 11"', color: '#000' }
      ]
    },
    {
      id: 'al-jaddaf',
      name: 'Al Jaddaf',
      properties: [
        { name: 'BINGHATTI "Ghost by Binghatti"', color: '#D4AF37' }
      ]
    },
    {
      id: 'jvt',
      name: 'JVT (Jumeirah Village Triangle)',
      properties: [
        { name: 'TIGER "Red square"', color: '#3B82F6' }
      ]
    }
  ];

  if (!apiKey) {
    console.error("Google Maps API key is missing");
    return <div>Error: Google Maps API key is missing</div>;
  }

  const amenitiesList = [
    { icon: '🏊', name: "Children's pool" },
    { icon: '🛎️', name: 'Concierge Service' },
    { icon: '🏢', name: 'Conference room' },
    { icon: '🚗', name: 'Covered Parking' },
    { icon: '💼', name: 'Coworking zone' },
    { icon: '🏃', name: 'Crossfit zone' },
    { icon: '🔌', name: 'Electric Vehicle Charger' },
    { icon: '♾️', name: 'Infinity pool' },
    { icon: '🏃‍♂️', name: 'Jogging tracks' },
    { icon: '🎮', name: 'Kids Play Area' },
    { icon: '💦', name: 'Kids splash pad' },
    { icon: '🌳', name: 'Landscaped garden' },
    { icon: '🏖️', name: 'Leisure areas' },
    { icon: '🛗', name: 'Lift' },
    { icon: '🏛️', name: 'Lobby' },
    { icon: '🧘', name: 'Meditation zone' },
    { icon: '👶', name: 'Nanny' },
    { icon: '🅿️', name: 'Parking' },
    { icon: '🎯', name: 'Recreational areas' },
    { icon: '🧖‍♀️', name: 'Spa' },
    { icon: '🛁', name: 'Shared Jacuzzi' },
    { icon: '📹', name: 'Security and CCTV' },
    { icon: '🏊‍♂️', name: 'Shared Pool' },
    { icon: '💪', name: 'Shared gym & fitness' },
    { icon: '🏠', name: 'Smart home' },
    { icon: '👥', name: 'Social zone' },
    { icon: '⚽', name: 'Sports ground' },
    { icon: '🚗', name: 'Valet parking' },
    { icon: '🚶‍♂️', name: 'Walking paths' },
    { icon: '🧘‍♀️', name: 'Yoga studio' }
  ];

  const tabItems = [
    {
      key: 'information',
      label: 'Information',
      children: (
        <div style={{ padding: '0' }}>
          {/* Property Details */}
          <div style={{ marginBottom: '24px' }}>
            {[
              { label: 'Developer', value: selectedProperty?.developer },
              { label: 'Price', value: selectedProperty?.price, expandable: true },
              { label: 'Price per ft²', value: selectedProperty?.price },
              { label: 'Size', value: selectedProperty?.size },
              { label: 'Handover', value: selectedProperty?.handover },
              { label: 'Unit Type', value: selectedProperty?.unitType },
              { label: 'Service Charge', value: selectedProperty?.serviceCharge },
              { label: 'Furnishing', value: selectedProperty?.furnishing },
              { label: 'Resale allowed after', value: selectedProperty?.resaleAllowed }
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 0',
                  borderBottom: index < 8 ? '1px solid #f0f0f0' : 'none'
                }}
              >
                <Text style={{ fontSize: '14px', color: '#666', fontWeight: '500' }}>
                  {item.label}
                </Text>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Text style={{ fontSize: '14px', color: '#333', textAlign: 'right' }}>
                    {item.value}
                  </Text>
                  {item.expandable && (
                    <span className="material-symbols-outlined" style={{ 
                      fontSize: '16px', 
                      color: '#666',
                      marginLeft: '8px'
                    }}>
                      keyboard_arrow_down
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      key: 'units',
      label: 'Units',
      children: (
        <div style={{ padding: '0' }}>
          <Collapse
            ghost
            expandIconPosition="end"
            items={[
              {
                key: '1br',
                label: (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <Text style={{ fontSize: '16px', fontWeight: '600', color: '#374151' }}>1 BR</Text>
                    <Text style={{ fontSize: '14px', color: '#6b7280' }}>3 units from 2,200,000 AED</Text>
                  </div>
                ),
                children: (
                  <div style={{ padding: '0 0 16px 0' }}>
                    {/* Partial Marina & Partial City View Units */}
                    <div style={{ marginBottom: '16px' }}>
                      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                        <span style={{ 
                          padding: '4px 12px', 
                          background: '#8B5CF6', 
                          color: 'white', 
                          borderRadius: '12px', 
                          fontSize: '12px',
                          fontWeight: '500'
                        }}>
                          Partial Marina
                        </span>
                        <span style={{ 
                          padding: '4px 12px', 
                          background: '#8B5CF6', 
                          color: 'white', 
                          borderRadius: '12px', 
                          fontSize: '12px',
                          fontWeight: '500'
                        }}>
                          Partial City View
                        </span>
                      </div>
                      
                      {/* Unit Cards */}
                      {[
                        {
                          size: '620 ft²',
                          price: '2,125,000',
                          code: 'NRHOM-3109',
                          type: 'Apartments',
                          floor: '21st Floor',
                          pricePerSqFt: '400.00 AED/ft²',
                          photos: '+12 Photos',
                          image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=150&h=100&fit=crop'
                        },
                        {
                          size: '820 ft²',
                          price: '7,125,000',
                          code: 'NRHOM-3100',
                          type: 'Apartments',
                          floor: '11th Floor',
                          pricePerSqFt: '6395.22 AED/ft²',
                          photos: '+9 Photos',
                          image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=150&h=100&fit=crop'
                        }
                      ].map((unit, index) => (
                        <div key={index} style={{
                          display: 'flex',
                          padding: '12px',
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          marginBottom: '12px',
                          background: '#fff'
                        }}>
                          <div style={{ position: 'relative', marginRight: '12px' }}>
                            <img 
                              src={unit.image}
                              alt="Unit"
                              style={{ 
                                width: '80px', 
                                height: '60px', 
                                borderRadius: '6px',
                                objectFit: 'cover'
                              }}
                            />
                            <div style={{
                              position: 'absolute',
                              bottom: '4px',
                              left: '4px',
                              background: 'rgba(0,0,0,0.7)',
                              color: 'white',
                              padding: '2px 6px',
                              borderRadius: '4px',
                              fontSize: '10px'
                            }}>
                              {unit.photos}
                            </div>
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                              <Text style={{ fontSize: '16px', fontWeight: '600', color: '#374151' }}>
                                {unit.size}
                              </Text>
                              <div style={{ textAlign: 'right' }}>
                                <Text style={{ fontSize: '16px', fontWeight: '600', color: '#374151' }}>
                                  {unit.price}
                                </Text>
                                <span className="material-symbols-outlined" style={{ 
                                  fontSize: '16px', 
                                  color: '#6b7280',
                                  marginLeft: '4px'
                                }}>
                                  info
                                </span>
                              </div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <div style={{ display: 'flex', alignItems: 'center' }}>
                                <span style={{ width: '8px', height: '8px', background: '#8B5CF6', borderRadius: '50%', marginRight: '8px' }}></span>
                                <Text style={{ fontSize: '12px', color: '#6b7280' }}>{unit.code}</Text>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center' }}>
                                <span style={{ width: '8px', height: '8px', background: '#8B5CF6', borderRadius: '50%', marginRight: '8px' }}></span>
                                <Text style={{ fontSize: '12px', color: '#6b7280' }}>{unit.type}</Text>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center' }}>
                                <span style={{ width: '8px', height: '8px', background: '#8B5CF6', borderRadius: '50%', marginRight: '8px' }}></span>
                                <Text style={{ fontSize: '12px', color: '#6b7280' }}>{unit.floor}</Text>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center' }}>
                                <span style={{ width: '8px', height: '8px', background: '#8B5CF6', borderRadius: '50%', marginRight: '8px' }}></span>
                                <Text style={{ fontSize: '12px', color: '#6b7280' }}>{unit.pricePerSqFt}</Text>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                      
                      {/* City View Button */}
                      <div style={{ textAlign: 'center', marginTop: '12px' }}>
                        <Button 
                          style={{ 
                            border: '1px solid #8B5CF6', 
                            color: '#8B5CF6', 
                            background: 'transparent',
                            borderRadius: '6px',
                            fontSize: '12px',
                            height: '32px'
                          }}
                        >
                          City View
                        </Button>
                      </div>
                    </div>
                    
                    {/* Partial Marina Unit */}
                    <div>
                      <div style={{ marginBottom: '12px' }}>
                        <span style={{ 
                          padding: '4px 12px', 
                          background: '#8B5CF6', 
                          color: 'white', 
                          borderRadius: '12px', 
                          fontSize: '12px',
                          fontWeight: '500'
                        }}>
                          Partial Marina
                        </span>
                      </div>
                      
                      <div style={{
                        display: 'flex',
                        padding: '12px',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        background: '#fff'
                      }}>
                        <div style={{ position: 'relative', marginRight: '12px' }}>
                          <img 
                            src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=150&h=100&fit=crop"
                            alt="Unit"
                            style={{ 
                              width: '80px', 
                              height: '60px', 
                              borderRadius: '6px',
                              objectFit: 'cover'
                            }}
                          />
                          <div style={{
                            position: 'absolute',
                            bottom: '4px',
                            left: '4px',
                            background: 'rgba(0,0,0,0.7)',
                            color: 'white',
                            padding: '2px 6px',
                            borderRadius: '4px',
                            fontSize: '10px'
                          }}>
                            +8 Photos
                          </div>
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                            <Text style={{ fontSize: '16px', fontWeight: '600', color: '#374151' }}>
                              1024 ft²
                            </Text>
                            <div style={{ textAlign: 'right' }}>
                              <Text style={{ fontSize: '16px', fontWeight: '600', color: '#374151' }}>
                                12,125,000
                              </Text>
                              <span className="material-symbols-outlined" style={{ 
                                fontSize: '16px', 
                                color: '#6b7280',
                                marginLeft: '4px'
                              }}>
                                info
                              </span>
                            </div>
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                              <span style={{ width: '8px', height: '8px', background: '#8B5CF6', borderRadius: '50%', marginRight: '8px' }}></span>
                              <Text style={{ fontSize: '12px', color: '#6b7280' }}>NRHOM-3117</Text>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                              <span style={{ width: '8px', height: '8px', background: '#8B5CF6', borderRadius: '50%', marginRight: '8px' }}></span>
                              <Text style={{ fontSize: '12px', color: '#6b7280' }}>Apartments</Text>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                              <span style={{ width: '8px', height: '8px', background: '#8B5CF6', borderRadius: '50%', marginRight: '8px' }}></span>
                              <Text style={{ fontSize: '12px', color: '#6b7280' }}>29th Floor</Text>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                              <span style={{ width: '8px', height: '8px', background: '#8B5CF6', borderRadius: '50%', marginRight: '8px' }}></span>
                              <Text style={{ fontSize: '12px', color: '#6b7280' }}>6632.52 AED/ft²</Text>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              },
              {
                key: '2br',
                label: (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <Text style={{ fontSize: '16px', fontWeight: '600', color: '#374151' }}>2 BR</Text>
                    <Text style={{ fontSize: '14px', color: '#6b7280' }}>6 units from 3,100,000 AED</Text>
                  </div>
                ),
                children: (
                  <div style={{ padding: '16px 0', textAlign: 'center', color: '#666' }}>
                    <Text>2 BR units details coming soon...</Text>
                  </div>
                )
              },
              {
                key: '3br',
                label: (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                    <Text style={{ fontSize: '16px', fontWeight: '600', color: '#374151' }}>3 BR</Text>
                    <Text style={{ fontSize: '14px', color: '#6b7280' }}>8 units from 3,750,000 AED</Text>
                  </div>
                ),
                children: (
                  <div style={{ padding: '16px 0', textAlign: 'center', color: '#666' }}>
                    <Text>3 BR units details coming soon...</Text>
                  </div>
                )
              }
            ]}
          />
        </div>
      )
    },
    {
      key: 'amenities',
      label: 'Amenities',
      children: (
        <div style={{ padding: '0' }}>
          {amenitiesList.map((amenity, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '12px 0',
                borderBottom: index < amenitiesList.length - 1 ? '1px solid #f5f5f5' : 'none'
              }}
            >
              <span style={{ fontSize: '18px', marginRight: '12px' }}>
                {amenity.icon}
              </span>
              <Text style={{ 
                fontSize: '14px', 
                color: '#374151',
                fontWeight: '400'
              }}>
                {amenity.name}
              </Text>
            </div>
          ))}
        </div>
      )
    },
    {
      key: 'payment',
      label: 'Payment',
      children: (
        <div style={{ padding: '0' }}>
          {/* Available Payment Methods */}
          <div style={{ marginBottom: '20px' }}>
            <Text style={{ 
              fontSize: '14px', 
              color: '#374151', 
              fontWeight: '600',
              display: 'block',
              marginBottom: '12px'
            }}>
              Available Payment Methods
            </Text>
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: '8px',
              marginBottom: '20px'
            }}>
              {[
                { name: 'Bank Cheque', color: '#3b82f6' },
                { name: 'Bank Transfer', color: '#10b981' },
                { name: 'Debit/Credit Card', color: '#f59e0b' },
                { name: 'Crypto', color: '#ef4444' },
                { name: 'Cash', color: '#6b7280' }
              ].map((method, index) => (
                <div
                  key={index}
                  style={{
                    padding: '6px 12px',
                    border: `1px solid ${method.color}`,
                    borderRadius: '16px',
                    fontSize: '12px',
                    color: method.color,
                    background: `${method.color}10`
                  }}
                >
                  {method.name}
                </div>
              ))}
            </div>
          </div>

          {/* Payment Plans */}
          <div>
            <Collapse
              ghost
              expandIconPosition="end"
              defaultActiveKey={['plan1']}
              items={[
                {
                  key: 'plan1',
                  label: (
                    <div>
                      <Text style={{ fontSize: '16px', color: '#be185d', fontWeight: '600' }}>
                        Payment Plan
                      </Text>
                      <Text style={{ fontSize: '12px', color: '#9ca3af', display: 'block', marginTop: '4px' }}>
                        No Post Handover
                      </Text>
                    </div>
                  ),
                  children: (
                    <div style={{ padding: '0' }}>
                      {/* Payment Schedule */}
                      {[
                        { percentage: '10% + 4% DUD + 5000 AED Admin fees', timing: 'On booking' },
                        { percentage: '5%', timing: 'After 1 month of booking' },
                        { percentage: '5%', timing: 'After 2 months of booking' },
                        { percentage: '5%', timing: 'After 5 months of booking' },
                        { percentage: '5%', timing: 'After 8 months Of booking' },
                        { percentage: '5%', timing: 'After 12 months of booking' },
                        { percentage: '5%', timing: '40% of completion' },
                        { percentage: '5%', timing: '60% of completion' },
                        { percentage: '5%', timing: '80% of completion' },
                        { percentage: '50%', timing: 'On handover' }
                      ].map((payment, index) => (
                        <div
                          key={index}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '12px 0',
                            borderBottom: index < 9 ? '1px solid #f0f0f0' : 'none'
                          }}
                        >
                          <Text style={{ fontSize: '14px', color: '#374151', fontWeight: '500' }}>
                            {payment.percentage}
                          </Text>
                          <Text style={{ fontSize: '14px', color: '#6b7280' }}>
                            {payment.timing}
                          </Text>
                        </div>
                      ))}
                    </div>
                  ),
                  style: {
                    background: '#fdf2f8',
                    borderRadius: '8px',
                    marginBottom: '16px'
                  }
                },
                {
                  key: 'plan2',
                  label: (
                    <div>
                      <Text style={{ fontSize: '14px', color: '#374151', fontWeight: '600' }}>
                        Payment Plan 1 (for 1 BR, 22 months post handover)
                      </Text>
                      <Text style={{ fontSize: '12px', color: '#9ca3af', display: 'block', marginTop: '4px' }}>
                        No Post Handover
                      </Text>
                    </div>
                  ),
                  children: (
                    <div style={{ padding: '16px 0', textAlign: 'center', color: '#666' }}>
                      <Text>Payment plan details coming soon...</Text>
                    </div>
                  ),
                  style: {
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }
                }
              ]}
            />
          </div>
        </div>
      )
    },
    {
      key: 'developer',
      label: 'Developer',
      children: (
        <div style={{ padding: '0' }}>
          {/* Developer Info */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '20px',
            padding: '16px',
            background: '#f9fafb',
            borderRadius: '8px'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              background: '#000',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: '600',
              marginRight: '16px'
            }}>
              IRTH
            </div>
            <div>
              <Text style={{ fontSize: '18px', fontWeight: '600', color: '#374151' }}>
                IRTH Group
              </Text>
            </div>
          </div>

          {/* Developer Description */}
          <div style={{ lineHeight: '1.6' }}>
            <Text style={{ fontSize: '14px', color: '#374151', marginBottom: '16px', display: 'block' }}>
              IRTH Group is a real estate investment platform based on the heritage of the famous Alshamsi family. 
              It adheres to the philosophy of creating value, innovating and creating world- class living spaces. 
              Rooted in a vibrant Dubai, IRTH Group continues to build on its heritage, drawing strength from more 
              than a century of history as part of a respected local family-owned conglomerate.
            </Text>
            <Text style={{ fontSize: '14px', color: '#374151' }}>
              IRTH's core values are trust, strength and flexibility, which guide its operations as a significant player in 
              the real estate investment market. IRTH ranks among the UAE's elite organizations, demonstrating an 
              unwavering commitment to excellence.
            </Text>
          </div>
        </div>
      )
    },
    {
      key: 'documents',
      label: 'Documents',
      children: (
        <div style={{ padding: '0' }}>
          {[
            'Technical-Brochure.pdf',
            'Project-Factsheet.pdf',
            'Rove-Home-Marina-Brochure.pdf'
          ].map((doc, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '16px 0',
                borderBottom: index < 2 ? '1px solid #f5f5f5' : 'none',
                cursor: 'pointer'
              }}
            >
              <span className="material-symbols-outlined" style={{ 
                fontSize: '20px', 
                color: '#8B5CF6',
                marginRight: '12px'
              }}>
                description
              </span>
              <Text style={{ 
                fontSize: '14px', 
                color: '#374151',
                fontWeight: '500'
              }}>
                {doc}
              </Text>
            </div>
          ))}
        </div>
      )
    }
  ];

  return (
    <>
      <APIProvider apiKey={apiKey}>
        <div style={{ height: "100%", width: "100%" }}>
          <Map
            defaultCenter={{ lat: 25.0772, lng: 55.1395 }}
            defaultZoom={11}
            style={{ width: "100%", height: "100%" }}
            mapId="DEMO_MAP_ID"
            disableDefaultUI={false}
            gestureHandling="greedy"
            zoomControl={true}
            mapTypeControl={false}
            fullscreenControl={false}
          >
            {locations.map((location) => (
              <Marker
                key={location.id}
                position={{ lat: location.lat, lng: location.lng }}
                onClick={() => handleMarkerClick(location)}
              />
            ))}
          </Map>
        </div>
      </APIProvider>

      {/* Property Details Drawer */}
      <Drawer
        title={null}
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        width={400}
        bodyStyle={{ 
          padding: 0,
          background: '#fff'
        }}
        headerStyle={{ display: 'none' }}
        closeIcon={null}
      >
        {selectedProperty && (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Property Image */}
            <div style={{ position: 'relative' }}>
              <Image
                src={selectedProperty.image}
                alt={selectedProperty.title}
                style={{ 
                  width: '100%', 
                  height: '240px', 
                  objectFit: 'cover',
                  borderRadius: '0'
                }}
                preview={false}
              />
              
              {/* Close Button */}
              <Button
                type="text"
                onClick={() => setDrawerOpen(false)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  background: 'rgba(255, 255, 255, 0.9)',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 0,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px', color: '#666' }}>
                  close
                </span>
              </Button>
            </div>

            {/* Property Content */}
            <div style={{ flex: 1, padding: '20px', overflow: 'auto' }}>
              {/* Property Title */}
              <Title level={4} style={{ 
                margin: '0 0 8px 0', 
                fontSize: '18px', 
                fontWeight: '600',
                color: '#333',
                lineHeight: '1.4'
              }}>
                {selectedProperty.title}
              </Title>

              {/* Property Description */}
              <Text style={{ 
                fontSize: '14px', 
                color: '#666', 
                lineHeight: '1.5',
                display: 'block',
                marginBottom: '20px'
              }}>
                {selectedProperty.description}
                <span style={{ color: '#8B5CF6', cursor: 'pointer', fontWeight: '500' }}>
                  {' '}More
                </span>
              </Text>

              {/* Action Buttons */}
              <div style={{ 
                display: 'flex', 
                gap: '12px', 
                marginBottom: '24px'
              }}>
                <Button 
                  style={{ 
                    flex: 1,
                    height: '40px',
                    border: '1px solid #8B5CF6',
                    color: '#8B5CF6',
                    background: 'transparent',
                    borderRadius: '6px',
                    fontWeight: '500'
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '16px', marginRight: '8px' }}>
                    list
                  </span>
                  Full Units List
                </Button>
                <Button 
                  onClick={handleProjectToCatalogue}
                  style={{ 
                    flex: 1,
                    height: '40px',
                    background: '#374151',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: '500'
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: '16px', marginRight: '8px' }}>
                    add
                  </span>
                  Project to Catalog
                </Button>
              </div>

              {/* Tabs */}
              <Tabs
                defaultActiveKey="information"
                items={tabItems}
                style={{ marginTop: '8px' }}
                tabBarStyle={{
                  marginBottom: '16px',
                  borderBottom: '1px solid #f0f0f0'
                }}
                tabBarGutter={24}
              />
            </div>
          </div>
        )}
      </Drawer>

      {/* Catalogue List Drawer */}
      <Drawer
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: '18px', fontWeight: '600' }}>Your Catalogs</Text>
            <div style={{ display: 'flex', gap: '8px' }}>
              <Button 
                type="primary"
                size="small"
                disabled={!selectedCatalogue}
                onClick={() => setPreviewModalOpen(true)}
                style={{ 
                  background: selectedCatalogue ? '#8B5CF6' : '#d1d5db', 
                  borderColor: selectedCatalogue ? '#8B5CF6' : '#d1d5db',
                  opacity: selectedCatalogue ? 1 : 0.6
                }}
              >
                Preview
              </Button>
              <Button 
                size="small"
                onClick={() => setSettingsModalOpen(true)}
                style={{ background: '#E879F9', borderColor: '#E879F9', color: 'white' }}
              >
                Settings
              </Button>
              <Button 
                size="small"
                style={{ background: '#EF4444', borderColor: '#EF4444', color: 'white' }}
              >
                Clear
              </Button>
            </div>
          </div>
        }
        placement="right"
        onClose={() => setCatalogueDrawerOpen(false)}
        open={catalogueDrawerOpen}
        width={600}
        bodyStyle={{ padding: '20px', background: '#f5f5f5' }}
      >
        {catalogues.map((catalogue) => (
          <div 
            key={catalogue.id} 
            style={{ 
              marginBottom: '20px',
              border: selectedCatalogue === catalogue.id ? '2px solid #8B5CF6' : '2px solid transparent',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
            onClick={() => setSelectedCatalogue(selectedCatalogue === catalogue.id ? null : catalogue.id)}
          >
            {/* Catalogue Header */}
            <div style={{
              background: selectedCatalogue === catalogue.id ? '#8B5CF6' : '#374151',
              color: 'white',
              padding: '12px 16px',
              borderRadius: '8px 8px 0 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '16px', marginRight: '8px' }}>
                  drag_indicator
                </span>
                <span style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: '#8B5CF6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: '600',
                  marginRight: '12px'
                }}>
                  {catalogue.name.charAt(0)}
                </span>
                <Text style={{ color: 'white', fontWeight: '500' }}>{catalogue.name}</Text>
              </div>
              <Button 
                type="text" 
                size="small"
                style={{ color: 'white' }}
                onClick={() => setSelectedCatalogue(catalogue.id)}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                  delete
                </span>
              </Button>
            </div>

            {/* Properties List */}
            <div style={{ background: 'white', borderRadius: '0 0 8px 8px' }}>
              {catalogue.properties.map((property, index) => (
                <div
                  key={index}
                  style={{
                    padding: '12px 16px',
                    borderBottom: index < catalogue.properties.length - 1 ? '1px solid #f0f0f0' : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '16px', marginRight: '12px', color: '#9ca3af' }}>
                      drag_indicator
                    </span>
                    <span style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: property.color,
                      marginRight: '12px'
                    }}></span>
                    <Text style={{ fontSize: '14px', color: '#374151' }}>{property.name}</Text>
                  </div>
                  <Button 
                    type="text" 
                    size="small"
                    style={{ color: '#ef4444' }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                      delete
                    </span>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Drawer>

      {/* Settings Modal */}
      <Modal
        title={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '20px', marginRight: '8px' }}>
              close
            </span>
            <Text style={{ fontSize: '18px', fontWeight: '600' }}>Catalog Settings</Text>
          </div>
        }
        open={settingsModalOpen}
        onCancel={() => setSettingsModalOpen(false)}
        width={800}
        style={{ top: 20 }}
        footer={[
          <Button key="reset" style={{ marginRight: 'auto' }}>
            Reset to Default
          </Button>,
          <Button key="save" type="primary" style={{ background: '#8B5CF6', borderColor: '#8B5CF6' }}>
            Save
          </Button>
        ]}
        bodyStyle={{ padding: '24px' }}
      >
        <div>
          {/* Theme Color */}
          <div style={{ marginBottom: '32px' }}>
            <Text style={{ fontSize: '16px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '8px' }}>
              Theme Color
            </Text>
            <Text style={{ fontSize: '14px', color: '#6b7280', display: 'block', marginBottom: '16px' }}>
              Select the theme for the catalog
            </Text>
            <div style={{ display: 'flex', gap: '16px' }}>
              {[
                { name: 'Dark', color: '#1f2937', selected: true },
                { name: 'Green', color: '#059669' },
                { name: 'Light', color: '#f3f4f6' }
              ].map((theme) => (
                <div key={theme.name} style={{ textAlign: 'center' }}>
                  <div style={{
                    width: '120px',
                    height: '80px',
                    background: theme.color,
                    borderRadius: '8px',
                    border: theme.selected ? '2px solid #8B5CF6' : '1px solid #e5e7eb',
                    marginBottom: '8px',
                    position: 'relative',
                    cursor: 'pointer'
                  }}>
                    {theme.selected && (
                      <span style={{
                        position: 'absolute',
                        top: '8px',
                        right: '8px',
                        color: 'white',
                        background: '#8B5CF6',
                        borderRadius: '50%',
                        width: '20px',
                        height: '20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px'
                      }}>
                        ✓
                      </span>
                    )}
                  </div>
                  <Text style={{ fontSize: '14px', color: theme.selected ? '#8B5CF6' : '#6b7280' }}>
                    {theme.name}
                  </Text>
                </div>
              ))}
            </div>
          </div>

          {/* Settings Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {[
              { label: 'Language', value: 'English' },
              { label: 'Measures', value: 'm2' },
              { label: 'Currency', value: 'AED' },
              { label: 'Additional Currency', value: 'AED' }
            ].map((setting) => (
              <div key={setting.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: '14px', color: '#374151', fontWeight: '500' }}>{setting.label}</Text>
                <Select 
                  defaultValue={setting.value}
                  style={{ width: 120 }}
                  options={[{ value: setting.value, label: setting.value }]}
                />
              </div>
            ))}

            {/* Toggle Options */}
            {[
              { label: 'Units with Layouts', desc: 'Lorem ipsum dolor sit amet consectetur. Sollicitudin suspendisse massa enim quis' },
              { label: 'Hide Units Numbers', desc: 'Lorem ipsum dolor sit amet consectetur' },
              { label: 'Full Units List', desc: 'Lorem ipsum dolor sit amet consectetur. Sollicitudin suspendis' },
              { label: 'Project Location', desc: 'Lorem ipsum dolor sit amet consectetur. Sollicitudin suspendisse massa enim quis' },
              { label: 'Developer Description', desc: 'Lorem ipsum dolor sit amet consectetur. Sollicitudin suspendisse massa enim quis ipsum dolor sit amet' },
              { label: 'Custom Slide', desc: 'Lorem ipsum dolor sit amet consec' }
            ].map((option) => (
              <div key={option.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1, marginRight: '16px' }}>
                  <Text style={{ fontSize: '14px', color: '#374151', fontWeight: '500', display: 'block', marginBottom: '4px' }}>
                    {option.label}
                  </Text>
                  <Text style={{ fontSize: '12px', color: '#6b7280', lineHeight: '1.4' }}>
                    {option.desc}
                  </Text>
                </div>
                <Switch size="small" />
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* Preview Modal */}
      <Modal
        title={
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '20px', marginRight: '8px' }}>
                close
              </span>
              <Text style={{ fontSize: '18px', fontWeight: '600' }}>Catalog Preview</Text>
            </div>
            <Button type="primary" style={{ background: '#8B5CF6', borderColor: '#8B5CF6' }}>
              Create Catalog
            </Button>
          </div>
        }
        open={previewModalOpen}
        onCancel={() => setPreviewModalOpen(false)}
        width="90%"
        style={{ maxWidth: '1200px', top: 20 }}
        footer={null}
        bodyStyle={{ padding: '0', height: '80vh' }}
      >
        <div style={{ 
          height: '100%', 
          background: '#f5f5f5', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '40px'
        }}>
          {/* PDF Preview Content */}
          <div style={{
            width: '100%',
            maxWidth: '800px',
            height: '100%',
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            padding: '40px',
            overflow: 'auto'
          }}>
            {/* PDF Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px' }}>
              <div style={{ 
                border: '2px solid #374151', 
                padding: '8px 16px', 
                fontSize: '14px', 
                fontWeight: '600',
                color: '#374151'
              }}>
                POSTER
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '16px', fontWeight: '600', color: '#3B82F6', marginBottom: '4px' }}>
                  REAL
                </div>
                <div style={{ fontSize: '16px', fontWeight: '600', color: '#3B82F6', marginBottom: '4px' }}>
                  ESTATE
                </div>
                <div style={{ fontSize: '12px', color: '#6b7280' }}>
                  LOGOTYPE
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div style={{ display: 'flex', gap: '40px', height: 'calc(100% - 120px)' }}>
              {/* Left Side */}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '48px', fontWeight: '300', color: '#374151', marginBottom: '8px' }}>
                  DREAM
                </div>
                <div style={{ 
                  fontSize: '48px', 
                  fontWeight: '700', 
                  color: 'white', 
                  background: '#3B82F6', 
                  padding: '8px 16px',
                  display: 'inline-block',
                  marginBottom: '8px'
                }}>
                  HOMES
                </div>
                <div style={{ fontSize: '48px', fontWeight: '300', color: '#374151', marginBottom: '32px' }}>
                  FOR SALE
                </div>

                <div style={{ borderBottom: '3px solid #3B82F6', width: '200px', marginBottom: '24px' }}></div>
                
                <div style={{ fontSize: '18px', fontWeight: '600', color: '#374151', marginBottom: '16px' }}>
                  Homes that match
                </div>
                
                <div style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.6', marginBottom: '16px' }}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </div>
                
                <div style={{ fontSize: '14px', color: '#6b7280', lineHeight: '1.6' }}>
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </div>
              </div>

              {/* Right Side - Images */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ position: 'relative', height: '40%' }}>
                  <img 
                    src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=200&fit=crop"
                    alt="Property"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: '16px',
                    right: '16px',
                    background: '#3B82F6',
                    color: 'white',
                    padding: '8px 16px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}>
                    YOUR DREAM HOME IS HERE
                  </div>
                </div>
                
                <div style={{ height: '30%' }}>
                  <img 
                    src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=150&fit=crop"
                    alt="Interior"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }}
                  />
                  <div style={{
                    background: '#3B82F6',
                    color: 'white',
                    padding: '8px 16px',
                    fontSize: '14px',
                    fontWeight: '500',
                    textAlign: 'center'
                  }}>
                    FIRST TITLE GOES HERE
                  </div>
                </div>
                
                <div style={{ height: '30%' }}>
                  <img 
                    src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=150&fit=crop"
                    alt="Living room"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px' }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default MapPage;










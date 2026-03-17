import React, { useState } from 'react';
import { Button, Typography, Drawer, List, Checkbox, Tag, Input, Collapse } from 'antd';
import { useAuth } from '../../app/auth/useAuth';
import MapPage from '../map/MapPage';

const { Text } = Typography;
const { Panel } = Collapse;

const CustomerDashboard = () => {
  const [selectedFilter, setSelectedFilter] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTitle, setDrawerTitle] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const { logout } = useAuth();

  const sidebarItems = [
    { icon: 'location_city', label: 'Emirates', active: false },
    { icon: 'place', label: 'District', active: false },
    { icon: 'business', label: 'Developer', active: true },
    { icon: 'more_horiz', label: 'More', active: false }
  ];

  const emiratesData = [
    { name: 'Abu Dhabi', color: '#8B5CF6' },
    { name: 'Ajman', color: '#8B5CF6' },
    { name: 'Al Fujairah', color: '#10B981' },
    { name: 'Dubai', color: '#EF4444' },
    { name: 'Ras Al Khaimah', color: '#8B5CF6' },
    { name: 'Sharjah', color: '#06B6D4' },
    { name: 'Umm Al Quwain', color: '#8B5CF6' }
  ];

  const districtData = [
    'Arjan',
    'Azizi Riviera at Meydan One',
    'Beach',
    'Blue Waters Island',
    'Bukadra',
    'Business Bay',
    'Canal District'
  ];

  const developerData = [
    { name: 'Emaar Properties', logo: '🏢', color: '#FFD700' },
    { name: 'IRTH Group', logo: '⚫', color: '#000000' },
    { name: 'LIV Developers', logo: '🏗️', color: '#4A90E2' },
    { name: 'LMD Developers', logo: '🏘️', color: '#2C3E50' },
    { name: "Mada'in Properties", logo: '🏛️', color: '#D4AF37' },
    { name: 'MAG Property Development', logo: '🔴', color: '#E74C3C' }
  ];

  const handleSidebarClick = (item: any) => {
    setSelectedFilter(item.label);
    setDrawerTitle(`Filter by ${item.label}`);
    setDrawerOpen(true);
  };

  const handleCheckboxChange = (itemName: string, checked: boolean) => {
    if (checked) {
      setSelectedItems([...selectedItems, itemName]);
    } else {
      setSelectedItems(selectedItems.filter(item => item !== itemName));
    }
  };

  const handleRemoveFilter = (itemName: string) => {
    setSelectedItems(selectedItems.filter(item => item !== itemName));
  };

  const handleClearAll = () => {
    setSelectedItems([]);
  };

  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex',
      background: '#f8fafc'
    }}>
      {/* Left Sidebar */}
      <div style={{
        width: '80px',
        background: '#fff',
        borderRight: '1px solid #e5e7eb',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '20px 0',
        boxShadow: '2px 0 8px rgba(0,0,0,0.1)'
      }}>
        {/* Logo */}
        <div style={{ 
          marginBottom: '40px',
          display: 'flex',
          gap: 4,
          alignItems: 'center'
        }}>
          <div style={{
            width: 20,
            height: 20,
            borderRadius: 4,
            background: 'linear-gradient(135deg, #7a41f7 0%, #f769ce 100%)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '10px'
          }}>
            P
          </div>
          <div style={{
            width: 20,
            height: 20,
            borderRadius: 4,
            background: 'linear-gradient(135deg, #f769ce 0%, #7a41f7 100%)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '10px'
          }}>
            M
          </div>
        </div>

        {/* Navigation Items */}
        {sidebarItems.map((item, index) => (
          <div
            key={index}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: item.active ? '#8B5CF6' : 'transparent',
              color: item.active ? '#fff' : '#6b7280',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
              cursor: 'pointer',
              fontSize: '20px',
              transition: 'all 0.2s'
            }}
            onClick={() => handleSidebarClick(item)}
          >
            <span className="material-symbols-outlined" style={{ 
              fontSize: '24px', 
              marginBottom: '2px',
              color: item.active ? '#fff' : '#6b7280'
            }}>
              {item.icon}
            </span>
            <Text style={{ 
              fontSize: '8px', 
              color: item.active ? '#fff' : '#6b7280',
              textAlign: 'center'
            }}>
              {item.label}
            </Text>
          </div>
        ))}

        {/* Profile Section at Bottom */}
        <div style={{ 
          marginTop: 'auto',
          padding: '16px 8px',
          borderTop: '1px solid #e5e7eb'
        }}>
          {/* User Avatar */}
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: '#f3f4f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '12px',
            cursor: 'pointer'
          }}>
            <img 
              src="https://i.pravatar.cc/100?img=12" 
              alt="Profile"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px'
              }}
            />
          </div>
          
          {/* Logout Button */}
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: '#f3f4f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onClick={logout}
          >
            <span className="material-symbols-outlined" style={{ 
              fontSize: '20px', 
              color: '#6b7280' 
            }}>
              logout
            </span>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div style={{ 
        flex: 1, 
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ width: '100%', height: '100%' }}>
          <MapPage />
        </div>
      </div>

      {/* Filter Drawer */}
      <Drawer
        title={drawerTitle}
        placement="left"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        width={300}
        mask={false}
        style={{ marginLeft: '80px' }}
        bodyStyle={{ 
          padding: 0,
          background: '#fff'
        }}
        headerStyle={{
          background: '#fff',
          borderBottom: '1px solid #f0f0f0',
          padding: '16px 24px'
        }}
        closeIcon={
          <span className="material-symbols-outlined" style={{ 
            fontSize: '20px', 
            color: '#6b7280' 
          }}>
            close
          </span>
        }
      >
        {selectedFilter === 'Emirates' && (
          <div style={{ padding: '0' }}>
            {/* Selected Filters Section */}
            {selectedItems.length > 0 && (
              <div style={{
                padding: '16px 24px',
                borderBottom: '1px solid #f0f0f0',
                background: '#fafafa'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <Text style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    fontWeight: '500'
                  }}>
                    Filters Selected:
                  </Text>
                  <Button
                    type="text"
                    size="small"
                    onClick={handleClearAll}
                    style={{
                      fontSize: '12px',
                      color: '#6b7280',
                      padding: '0',
                      height: 'auto',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    Clear All
                    <span className="material-symbols-outlined" style={{ 
                      fontSize: '16px', 
                      marginLeft: '4px' 
                    }}>
                      close
                    </span>
                  </Button>
                </div>
                
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}>
                  {selectedItems.map((item) => (
                    <Tag
                      key={item}
                      closable
                      onClose={() => handleRemoveFilter(item)}
                      style={{
                        background: '#e0f2fe',
                        border: '1px solid #0ea5e9',
                        borderRadius: '16px',
                        padding: '4px 12px',
                        fontSize: '12px',
                        color: '#0369a1',
                        margin: 0
                      }}
                    >
                      {item}
                    </Tag>
                  ))}
                </div>
              </div>
            )}

            {emiratesData.map((emirate, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '16px 24px',
                  borderBottom: index < emiratesData.length - 1 ? '1px solid #f5f5f5' : 'none',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f9fafb';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                {/* Colored Flag Icon */}
                <div
                  style={{
                    width: '20px',
                    height: '14px',
                    borderRadius: '2px',
                    background: emirate.color,
                    marginRight: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <span style={{ 
                    fontSize: '10px', 
                    color: '#fff',
                    fontWeight: '600'
                  }}>
                    🏳️
                  </span>
                </div>

                {/* Emirate Name */}
                <Text style={{ 
                  flex: 1,
                  fontSize: '14px',
                  color: '#374151',
                  fontWeight: '500'
                }}>
                  {emirate.name}
                </Text>

                {/* Checkbox */}
                <Checkbox
                  checked={selectedItems.includes(emirate.name)}
                  onChange={(e) => handleCheckboxChange(emirate.name, e.target.checked)}
                  style={{
                    transform: 'scale(1.1)'
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {selectedFilter === 'District' && (
          <div style={{ padding: '0' }}>
            {/* Selected Filters Section */}
            {selectedItems.length > 0 && (
              <div style={{
                padding: '16px 24px',
                borderBottom: '1px solid #f0f0f0',
                background: '#fafafa'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <Text style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    fontWeight: '500'
                  }}>
                    Filters Selected:
                  </Text>
                  <Button
                    type="text"
                    size="small"
                    onClick={handleClearAll}
                    style={{
                      fontSize: '12px',
                      color: '#6b7280',
                      padding: '0',
                      height: 'auto',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    Clear All
                    <span className="material-symbols-outlined" style={{ 
                      fontSize: '16px', 
                      marginLeft: '4px' 
                    }}>
                      close
                    </span>
                  </Button>
                </div>
                
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}>
                  {selectedItems.map((item) => (
                    <Tag
                      key={item}
                      closable
                      onClose={() => handleRemoveFilter(item)}
                      style={{
                        background: '#e0f2fe',
                        border: '1px solid #0ea5e9',
                        borderRadius: '16px',
                        padding: '4px 12px',
                        fontSize: '12px',
                        color: '#0369a1',
                        margin: 0
                      }}
                    >
                      {item}
                    </Tag>
                  ))}
                </div>
              </div>
            )}

            {/* Search Input */}
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #f0f0f0' }}>
              <Input
                placeholder="Search District..."
                prefix={
                  <span className="material-symbols-outlined" style={{ 
                    fontSize: '18px', 
                    color: '#9ca3af' 
                  }}>
                    search
                  </span>
                }
                style={{
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  fontSize: '14px'
                }}
              />
            </div>

            {/* District List */}
            {districtData.map((district, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '16px 24px',
                  borderBottom: index < districtData.length - 1 ? '1px solid #f5f5f5' : 'none',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f9fafb';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <Text style={{ 
                  flex: 1,
                  fontSize: '14px',
                  color: '#374151',
                  fontWeight: '500'
                }}>
                  {district}
                </Text>

                <Checkbox
                  checked={selectedItems.includes(district)}
                  onChange={(e) => handleCheckboxChange(district, e.target.checked)}
                  style={{
                    transform: 'scale(1.1)'
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {selectedFilter === 'Developer' && (
          <div style={{ padding: '0' }}>
            {/* Selected Filters Section */}
            {selectedItems.length > 0 && (
              <div style={{
                padding: '16px 24px',
                borderBottom: '1px solid #f0f0f0',
                background: '#fafafa'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <Text style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    fontWeight: '500'
                  }}>
                    Filters Selected:
                  </Text>
                  <Button
                    type="text"
                    size="small"
                    onClick={handleClearAll}
                    style={{
                      fontSize: '12px',
                      color: '#6b7280',
                      padding: '0',
                      height: 'auto',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    Clear All
                    <span className="material-symbols-outlined" style={{ 
                      fontSize: '16px', 
                      marginLeft: '4px' 
                    }}>
                      close
                    </span>
                  </Button>
                </div>
                
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}>
                  {selectedItems.map((item) => (
                    <Tag
                      key={item}
                      closable
                      onClose={() => handleRemoveFilter(item)}
                      style={{
                        background: '#e0f2fe',
                        border: '1px solid #0ea5e9',
                        borderRadius: '16px',
                        padding: '4px 12px',
                        fontSize: '12px',
                        color: '#0369a1',
                        margin: 0
                      }}
                    >
                      {item}
                    </Tag>
                  ))}
                </div>
              </div>
            )}

            {/* Search Input */}
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #f0f0f0' }}>
              <Input
                placeholder="Search Developer..."
                prefix={
                  <span className="material-symbols-outlined" style={{ 
                    fontSize: '18px', 
                    color: '#9ca3af' 
                  }}>
                    search
                  </span>
                }
                style={{
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  fontSize: '14px'
                }}
              />
            </div>

            {/* Developer List */}
            {developerData.map((developer, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '16px 24px',
                  borderBottom: index < developerData.length - 1 ? '1px solid #f5f5f5' : 'none',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f9fafb';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                {/* Developer Logo */}
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: developer.color,
                    marginRight: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <span style={{ 
                    fontSize: '16px', 
                    color: developer.color === '#000000' ? '#fff' : '#fff'
                  }}>
                    {developer.logo}
                  </span>
                </div>

                {/* Developer Name */}
                <Text style={{ 
                  flex: 1,
                  fontSize: '14px',
                  color: '#374151',
                  fontWeight: '500'
                }}>
                  {developer.name}
                </Text>

                {/* Checkbox */}
                <Checkbox
                  checked={selectedItems.includes(developer.name)}
                  onChange={(e) => handleCheckboxChange(developer.name, e.target.checked)}
                  style={{
                    transform: 'scale(1.1)'
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {selectedFilter === 'More' && (
          <div style={{ padding: '0' }}>
            {/* Selected Filters Section */}
            {selectedItems.length > 0 && (
              <div style={{
                padding: '16px 24px',
                borderBottom: '1px solid #f0f0f0',
                background: '#fafafa'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px'
                }}>
                  <Text style={{
                    fontSize: '12px',
                    color: '#6b7280',
                    fontWeight: '500'
                  }}>
                    Filters Selected:
                  </Text>
                  <Button
                    type="text"
                    size="small"
                    onClick={handleClearAll}
                    style={{
                      fontSize: '12px',
                      color: '#6b7280',
                      padding: '0',
                      height: 'auto',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    Clear All
                    <span className="material-symbols-outlined" style={{ 
                      fontSize: '16px', 
                      marginLeft: '4px' 
                    }}>
                      close
                    </span>
                  </Button>
                </div>
                
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}>
                  {selectedItems.map((item) => (
                    <Tag
                      key={item}
                      closable
                      onClose={() => handleRemoveFilter(item)}
                      style={{
                        background: '#e0f2fe',
                        border: '1px solid #0ea5e9',
                        borderRadius: '16px',
                        padding: '4px 12px',
                        fontSize: '12px',
                        color: '#0369a1',
                        margin: 0
                      }}
                    >
                      {item}
                    </Tag>
                  ))}
                </div>
              </div>
            )}

            {/* More Filters Content */}
            <div style={{ padding: '16px 24px' }}>
              <Collapse
                ghost
                expandIconPosition="right"
                style={{ background: 'transparent' }}
              >
                <Panel
                  header={
                    <Text style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                      Highlight on Map
                    </Text>
                  }
                  key="highlight"
                  style={{ padding: 0, border: 'none' }}
                >
                  <div style={{ paddingLeft: '0', marginTop: '12px' }}>
                    {['Favorites', 'Sold Out', 'Launches', "Developer's Stock", 'Resale', 'Our Units'].map((item) => (
                      <div
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '8px 0',
                          background: item === 'Favorites' ? '#f3f4f6' : 'transparent',
                          borderRadius: '4px',
                          paddingLeft: item === 'Favorites' ? '12px' : '0',
                          paddingRight: item === 'Favorites' ? '12px' : '0'
                        }}
                      >
                        <Text style={{ 
                          fontSize: '13px', 
                          color: '#6b7280',
                          fontWeight: item === 'Favorites' ? '500' : '400'
                        }}>
                          {item}
                        </Text>
                        <Checkbox
                          checked={selectedItems.includes(item)}
                          onChange={(e) => handleCheckboxChange(item, e.target.checked)}
                        />
                      </div>
                    ))}
                  </div>
                </Panel>

                {['Price', 'Price per ft²', 'Size', 'Handover', 'Layout', 'Unit Types', 'Height', 'Furnishing', 'Service Charge'].map((section) => (
                  <Panel
                    header={
                      <Text style={{ fontSize: '14px', fontWeight: '600', color: '#374151' }}>
                        {section}
                      </Text>
                    }
                    key={section}
                    style={{ padding: 0, border: 'none' }}
                  >
                    <div style={{ paddingLeft: '0', marginTop: '12px' }}>
                      <Text style={{ fontSize: '13px', color: '#6b7280' }}>
                        {section} options coming soon...
                      </Text>
                    </div>
                  </Panel>
                ))}
              </Collapse>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
};

export default CustomerDashboard;










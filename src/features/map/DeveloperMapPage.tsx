import React, { useState, useMemo } from 'react';
import { Input, Button } from 'antd';
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { SearchOutlined, PlusOutlined } from '@ant-design/icons';

interface MapLocation {
  id: string;
  lat: number;
  lng: number;
  title: string;
}

const DeveloperMapPage: React.FC = () => {
  const [searchValue, setSearchValue] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  // Sample property locations for the map
  const locations: MapLocation[] = [
    { id: '1', lat: 25.0772, lng: 55.1395, title: 'Damac Hills 2 Dubai, United Arab Emirates' },
    { id: '2', lat: 25.1972, lng: 55.2744, title: 'Downtown Dubai, United Arab Emirates' },
    { id: '3', lat: 25.1124, lng: 55.1390, title: 'Palm Jumeirah, Dubai, United Arab Emirates' },
    { id: '4', lat: 25.0657, lng: 55.1713, title: 'Emirates Hills, Dubai, United Arab Emirates' },
    { id: '5', lat: 25.2048, lng: 55.2708, title: 'Business Bay, Dubai, United Arab Emirates' },
    { id: '6', lat: 25.1310, lng: 55.1451, title: 'Jumeirah Beach Residence, Dubai, United Arab Emirates' },
    { id: '7', lat: 25.0424, lng: 55.1394, title: 'Dubai Marina, Dubai, United Arab Emirates' },
    { id: '8', lat: 25.2285, lng: 55.2845, title: 'Dubai Hills Estate, Dubai, United Arab Emirates' },
    { id: '9', lat: 25.1972, lng: 55.2744, title: 'DIFC, Dubai, United Arab Emirates' },
    { id: '10', lat: 25.0772, lng: 55.1395, title: 'Sheikh Zayed Road, Dubai, United Arab Emirates' },
    { id: '11', lat: 25.0424, lng: 55.1394, title: 'Marina Walk, Dubai Marina, United Arab Emirates' },
    { id: '12', lat: 25.1124, lng: 55.1390, title: 'Palm Jumeirah Frond, Dubai, United Arab Emirates' },
    { id: '13', lat: 25.2285, lng: 55.2845, title: 'Dubai Hills Park, Dubai Hills Estate, United Arab Emirates' },
    { id: '14', lat: 25.0657, lng: 55.1713, title: 'Emirates Hills Golf Club, Dubai, United Arab Emirates' },
    { id: '15', lat: 25.2048, lng: 55.2708, title: 'Business Bay Canal, Dubai, United Arab Emirates' }
  ];

  // Filter locations based on search input
  const filteredLocations = useMemo(() => {
    if (!searchValue.trim()) return [];
    return locations.filter(location => 
      location.title.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [searchValue, locations]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    setShowDropdown(value.trim().length > 0);
  };

  const handleLocationSelect = (location: MapLocation) => {
    setSearchValue(location.title);
    setShowDropdown(false);
  };

  const handleAddProperty = () => {
    // Navigate to add property page or open modal
    console.log('Add property for location:', filteredLocations[0].title);
  };

  if (!apiKey) {
    console.error("Google Maps API key is missing");
    return <div>Error: Google Maps API key is missing</div>;
  }

  return (
    <div style={{ height: '100%', width: '100%', position: 'relative' }}>
      {/* Search Input */}
      <div style={{ 
        position: 'absolute', 
        top: '16px', 
        left: '16px', 
        right: '16px',
        zIndex: 1000
      }}>
        <div style={{ flex: 1, maxWidth: '400px', position: 'relative' }}>
          <Input
            size="large"
            placeholder="Search location..."
            prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
            value={searchValue}
            onChange={handleSearchChange}
            onFocus={() => setShowDropdown(searchValue.trim().length > 0)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            style={{
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              border: '1px solid #e5e7eb',
              backgroundColor: 'white'
            }}
          />
          
          {/* Location suggestion dropdown */}
          {showDropdown && filteredLocations.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: 'white',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              border: '1px solid #e5e7eb',
              marginTop: '4px',
              maxHeight: '300px',
              overflowY: 'auto',
              zIndex: 1001
            }}>
              {filteredLocations.map((location, index) => (
                <div
                  key={location.id}
                  onClick={() => handleLocationSelect(location)}
                  style={{
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                    borderBottom: index < filteredLocations.length - 1 ? '1px solid #f3f4f6' : (filteredLocations.length === 1 ? '1px solid #f3f4f6' : 'none'),
                    transition: 'background-color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f9fafb';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <span className="material-symbols-outlined" style={{ 
                    fontSize: '18px', 
                    color: '#6b7280',
                    marginRight: '12px'
                  }}>
                    location_on
                  </span>
                  <span style={{ color: '#374151', fontSize: '14px' }}>
                    {location.title}
                  </span>
                </div>
              ))}
              
              {/* Add Property Button - only show when exactly one location is filtered */}
              {filteredLocations.length === 1 && (
                <div
                  onClick={handleAddProperty}
                  style={{
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    backgroundColor: '#8b5cf6',
                    color: 'white',
                    fontWeight: '500',
                    fontSize: '14px',
                    borderRadius: '0 0 8px 8px',
                    transition: 'background-color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#7c3aed';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#8b5cf6';
                  }}
                >
                  <PlusOutlined style={{ marginRight: '8px', fontSize: '14px' }} />
                  Add Property
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Map Container */}
      <APIProvider apiKey={apiKey}>
        <Map
          defaultCenter={{ lat: 25.0772, lng: 55.1395 }}
          defaultZoom={11}
          style={{ width: "100%", height: "100%" }}
          mapId=""
          disableDefaultUI={false}
          gestureHandling="greedy"
          zoomControl={true}
          mapTypeControl={false}
          fullscreenControl={false}
          streetViewControl={false}
        >
          {locations.map((location) => (
            <Marker
              key={location.id}
              position={{ lat: location.lat, lng: location.lng }}
              title={location.title}
            />
          ))}
        </Map>
      </APIProvider>
    </div>
  );
};

export default DeveloperMapPage;

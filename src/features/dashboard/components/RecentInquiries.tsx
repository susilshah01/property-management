import React from 'react';
import { Card, Button, Row, Col, Avatar } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';

export const RecentInquiries: React.FC = () => {
  const inquiries = [
    {
      name: "John Smith",
      project: "Azure Heights",
      time: "2 hours ago",
      message: "I'm interested in the 2-bedroom apartment on the 15th floor. Could you provide more details about the amenities?",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
    },
    {
      name: "Sarah Johnson", 
      project: "Palm Vista Residencies",
      time: "4 hours ago",
      message: "What are the payment plans available for the 3-bedroom units?",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face"
    },
    {
      name: "Michael Chen",
      project: "Marina Edge Towers", 
      time: "6 hours ago",
      message: "I'd like to schedule a site visit for this weekend. Is that possible?",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
    },
    {
      name: "Emma Wilson",
      project: "The Sterling Gate",
      time: "1 day ago", 
      message: "Can you send me the floor plans for the villa units?",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face"
    },
    {
      name: "David Rodriguez",
      project: "Crescent Horizon",
      time: "1 day ago",
      message: "What's the expected completion date for Phase 2?",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face"
    }
  ];

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("");
  };

  return (
    <Card 
          title={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: 0 }}>
                Recent Inquiries
              </h2>
              <Button 
                type="text" 
                style={{ color: '#7A41F7', fontWeight: 500 }}
              >
                View All
              </Button>
            </div>
          }
          style={{ boxShadow: '0px 0px 14px 0px #0000000A' }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {inquiries.map((inquiry, index) => (
              <div 
                key={index} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  gap: '12px', 
                  padding: '12px', 
                  borderRadius: '8px',
                  transition: 'background-color 0.2s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f9fafb';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div style={{ position: 'relative' }}>
                  <Avatar 
                    src={inquiry.avatar}
                    size={40}
                    style={{ 
                      backgroundColor: '#d1d5db',
                      color: '#6b7280',
                      fontWeight: 500
                    }}
                  >
                    {getInitials(inquiry.name)}
                  </Avatar>
                  {false && (
                    <div style={{
                      position: 'absolute',
                      bottom: '-2px',
                      right: '-2px',
                      width: '12px',
                      height: '12px',
                      backgroundColor: '#10b981',
                      borderRadius: '50%',
                      border: '2px solid white'
                    }} />
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between', 
                    marginBottom: '4px' 
                  }}>
                    <h4 style={{ 
                      fontWeight: 500, 
                      color: '#111827', 
                      fontSize: '14px',
                      margin: 0
                    }}>
                      {inquiry.name}
                    </h4>
                    <span style={{ fontSize: '12px', color: '#6b7280' }}>
                      {inquiry.time}
                    </span>
                  </div>
                  <p style={{ 
                    fontSize: '14px', 
                    color: '#6b7280', 
                    margin: 0,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical'
                  }}>
                    {inquiry.message}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            marginTop: '24px'
          }}>
            <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
              Showing 1 to 5 of 45 entries
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Button icon={<LeftOutlined />}>
                Previous
              </Button>
              <Button 
                type="primary"
                style={{ 
                  background: '#7A41F7', 
                  borderColor: '#7A41F7' 
                }}
              >
                1
              </Button>
              <Button>2</Button>
              <Button>3</Button>
              <Button>4</Button>
              <Button>5</Button>
              <span style={{ color: '#9ca3af' }}>...</span>
              <Button>9</Button>
              <Button icon={<RightOutlined />}>
                Next
              </Button>
            </div>
          </div>
        </Card>
  );
};

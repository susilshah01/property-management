import React, { useState } from 'react';
import { Input, Avatar, Typography, Card, Layout, Space, Badge, Button, Select, Divider } from 'antd';
import { 
  SearchOutlined, 
  MessageOutlined, 
  UserOutlined, 
  SendOutlined,
  BoldOutlined,
  ItalicOutlined,
  UnderlineOutlined,
  UnorderedListOutlined,
  AlignLeftOutlined,
  AlignCenterOutlined,
  AlignRightOutlined,
  LinkOutlined,
  PictureOutlined,
  PaperClipOutlined
} from '@ant-design/icons';

const { Sider, Content, Footer } = Layout;
const { Title, Text } = Typography;

interface ChatContact {
  id: number;
  name: string;
  avatar?: string;
  initials: string;
  lastMessage?: string;
  timestamp?: string;
  unreadCount?: number;
  status?: 'online' | 'offline' | 'away';
}

interface ConversationMessage {
  id: number;
  type: 'your_response' | 'developer_response';
  subject: string;
  content: string;
  timestamp?: string;
}

const chatContacts: ChatContact[] = [
  {
    id: 1,
    name: "UrbanNest Properties",
    avatar: "/professional-real-estate-agent.png",
    initials: "UN",
    lastMessage: "Thanks for the property details",
    timestamp: "2 min ago",
    unreadCount: 2,
    status: 'online',
  },
  {
    id: 2,
    name: "FutureCity Developers",
    avatar: "/modern-city-developer.png",
    initials: "FC",
    lastMessage: "When can we schedule a meeting?",
    timestamp: "1 hour ago",
    unreadCount: 0,
    status: 'online',
  },
  {
    id: 3,
    name: "Elite Home Builders",
    avatar: "/construction-professional.png",
    initials: "EH",
    lastMessage: "Project update attached",
    timestamp: "3 hours ago",
    unreadCount: 1,
    status: 'away',
  },
  {
    id: 4,
    name: "Pearl Horizon Real Estate",
    avatar: "/luxury-real-estate-agent.png",
    initials: "PH",
    lastMessage: "Looking forward to our collaboration",
    timestamp: "Yesterday",
    unreadCount: 0,
    status: 'offline',
  },
];

const conversationData: Record<number, ConversationMessage[]> = {
  1: [
    {
      id: 1,
      type: 'your_response',
      subject: 'Your Property Listing Has Been Approved on PropMap',
      content: `Hi John,

We're happy to inform you that your property listing titled "[Property Title]" has been successfully reviewed and approved by our team.
It is now live on PropMap and visible to potential renters and buyers across the UAE.

Warm regards,
The PropMap Team
+971 58 721 4398`,
      timestamp: '2 hours ago'
    },
    {
      id: 2,
      type: 'developer_response',
      subject: 'Follow-up on Property Listing Approval - "Ocean Breeze Tower Studio"',
      content: `Dear Admin,

I'm reaching out to follow up on the status of my recently submitted property listing titled "Ocean Breeze Tower Studio", located in Al Reem Island, Abu Dhabi. I submitted this listing on July 5, 2025, and as of today, it still appears as pending approval on my dashboard.

If there's any missing information or corrections needed on my end, please let me know — I'll be happy to update the listing accordingly.

Looking forward to your response. Thank you for your continued support and for providing such a reliable platform through PropMap.

Best regards,
Mohamed Al Qasimi
Azure Horizon Real Estate
+971 55 229 7146`,
      timestamp: '30 min ago'
    }
  ]
};

export const ChatInterface: React.FC = () => {
  const [selectedContact, setSelectedContact] = useState<ChatContact | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isComposing, setIsComposing] = useState(false);
  const [composeData, setComposeData] = useState({
    to: 'admin123@gmail.com',
    subject: '',
    content: ''
  });

  const filteredContacts = chatContacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return '#52c41a';
      case 'away': return '#faad14';
      case 'offline': return '#d9d9d9';
      default: return '#d9d9d9';
    }
  };

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)', background: '#f5f5f5' }}>
      {/* Chat Sidebar */}
      <div 
        style={{ 
          width: '320px',
          background: '#fff', 
          borderRight: '1px solid #f0f0f0',
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Sidebar Header */}
        <div style={{ padding: '20px 16px 16px 16px', borderBottom: '1px solid #f0f0f0' }}>
          <Title level={3} style={{ margin: '0 0 12px 0', color: '#1f2937', fontSize: '18px' }}>
            Chat
          </Title>
          <Input
            placeholder="Search developers..."
            prefix={<SearchOutlined style={{ color: '#6b7280' }} />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              backgroundColor: '#f9fafb',
              border: '1px solid #e5e7eb',
              borderRadius: '8px'
            }}
          />
        </div>

        {/* Chat Contacts */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {filteredContacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => {
                setSelectedContact(contact);
                setIsComposing(false);
              }}
              style={{
                padding: '16px',
                borderBottom: '1px solid #f5f5f5',
                cursor: 'pointer',
                backgroundColor: selectedContact?.id === contact.id ? '#f0f9ff' : 'transparent',
                transition: 'background-color 0.2s ease',
                borderLeft: selectedContact?.id === contact.id ? '4px solid #3b82f6' : '4px solid transparent'
              }}
              onMouseEnter={(e) => {
                if (selectedContact?.id !== contact.id) {
                  e.currentTarget.style.backgroundColor = '#f9fafb';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedContact?.id !== contact.id) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Badge
                  dot
                  color={getStatusColor(contact.status || 'offline')}
                  offset={[-8, 8]}
                >
                  <Avatar 
                    size={48}
                    src={contact.avatar}
                    style={{ 
                      backgroundColor: '#e5e7eb',
                      color: '#6b7280',
                      fontSize: '16px',
                      fontWeight: 600
                    }}
                  >
                    {contact.initials}
                  </Avatar>
                </Badge>
                
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <Text strong style={{ color: '#1f2937', fontSize: '14px' }}>
                      {contact.name}
                    </Text>
                    {contact.unreadCount && contact.unreadCount > 0 && (
                      <Badge 
                        count={contact.unreadCount} 
                        size="small"
                        style={{ backgroundColor: '#3b82f6' }}
                      />
                    )}
                  </div>
                  
                  {contact.lastMessage && (
                    <Text 
                      type="secondary" 
                      style={{ 
                        fontSize: '12px',
                        display: 'block',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {contact.lastMessage}
                    </Text>
                  )}
                  
                  {contact.timestamp && (
                    <Text 
                      type="secondary" 
                      style={{ fontSize: '11px', color: '#9ca3af' }}
                    >
                      {contact.timestamp}
                    </Text>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', background: '#f5f5f5' }}>
          {selectedContact ? (
            isComposing ? (
              // Compose View
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#fff' }}>
                {/* Compose Header */}
                <div style={{ padding: '24px', borderBottom: '1px solid #f0f0f0' }}>
                  <Space direction="vertical" style={{ width: '100%' }} size="large">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <Text strong style={{ width: '60px', color: '#374151' }}>To:</Text>
                      <Input 
                        value={composeData.to}
                        onChange={(e) => setComposeData({...composeData, to: e.target.value})}
                        style={{ flex: 1, borderColor: '#e5e7eb' }}
                      />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <Text strong style={{ width: '60px', color: '#374151' }}>Subject:</Text>
                      <Input 
                        placeholder="Enter subject..."
                        value={composeData.subject}
                        onChange={(e) => setComposeData({...composeData, subject: e.target.value})}
                        style={{ flex: 1, borderColor: '#e5e7eb' }}
                      />
                    </div>
                  </Space>
                </div>

                {/* Rich Text Editor Toolbar */}
                <div style={{ 
                  padding: '12px 24px', 
                  borderBottom: '1px solid #f0f0f0', 
                  background: '#f9fafb' 
                }}>
                  <Space size="small" wrap>
                    <Button size="small" icon={<BoldOutlined />} />
                    <Button size="small" icon={<ItalicOutlined />} />
                    <Button size="small" icon={<UnderlineOutlined />} />
                    <Divider type="vertical" />
                    <Button size="small" icon={<UnorderedListOutlined />} />
                    <Button size="small" icon={<AlignLeftOutlined />} />
                    <Button size="small" icon={<AlignCenterOutlined />} />
                    <Button size="small" icon={<AlignRightOutlined />} />
                    <Divider type="vertical" />
                    <Button size="small" icon={<LinkOutlined />} />
                    <Button size="small" icon={<PictureOutlined />} />
                    <Button size="small" icon={<PaperClipOutlined />} />
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
                      <Select defaultValue="styles" size="small" style={{ width: 80 }}>
                        <Select.Option value="styles">Styles</Select.Option>
                      </Select>
                      <Select defaultValue="normal" size="small" style={{ width: 80 }}>
                        <Select.Option value="normal">Normal</Select.Option>
                      </Select>
                    </div>
                  </Space>
                </div>

                {/* Message Compose Area */}
                <div style={{ flex: 1, padding: '24px' }}>
                  <Input.TextArea
                    placeholder="Type your message here..."
                    value={composeData.content}
                    onChange={(e) => setComposeData({...composeData, content: e.target.value})}
                    style={{ 
                      height: '100%', 
                      resize: 'none', 
                      borderColor: '#e5e7eb',
                      fontSize: '14px'
                    }}
                  />
                </div>

                {/* Compose Actions */}
                <div style={{ 
                  padding: '24px', 
                  background: '#fff', 
                  borderTop: '1px solid #f0f0f0',
                  display: 'flex',
                  gap: '12px'
                }}>
                  <Button 
                    type="primary"
                    style={{
                      backgroundColor: '#7c3aed',
                      borderColor: '#7c3aed',
                      paddingLeft: '32px',
                      paddingRight: '32px'
                    }}
                    onClick={() => {
                      setIsComposing(false);
                      // Handle send logic here
                    }}
                  >
                    Send
                  </Button>
                  <Button 
                    style={{
                      paddingLeft: '32px',
                      paddingRight: '32px'
                    }}
                    onClick={() => setIsComposing(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              // Conversation View
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              {/* Chat Header */}
              <div style={{
                padding: '16px 24px',
                background: '#fff',
                borderBottom: '1px solid #f0f0f0',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <Badge
                  dot
                  color={getStatusColor(selectedContact.status || 'offline')}
                  offset={[-8, 8]}
                >
                  <Avatar 
                    size={40}
                    src={selectedContact.avatar}
                    style={{ backgroundColor: '#e5e7eb', color: '#6b7280' }}
                  >
                    {selectedContact.initials}
                  </Avatar>
                </Badge>
                <div>
                  <Text strong style={{ fontSize: '16px', color: '#1f2937' }}>
                    {selectedContact.name}
                  </Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: '12px', textTransform: 'capitalize' }}>
                    {selectedContact.status}
                  </Text>
                </div>
              </div>

              {/* Chat Messages Area */}
              <div style={{
                flex: 1,
                padding: '24px',
                background: '#f9fafb',
                overflowY: 'auto'
              }}>
                {conversationData[selectedContact.id] ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {conversationData[selectedContact.id].map((message) => (
                      <Card 
                        key={message.id}
                        style={{
                          backgroundColor: message.type === 'your_response' ? '#eff6ff' : '#fff',
                          border: message.type === 'your_response' ? '1px solid #dbeafe' : '1px solid #f0f0f0',
                          borderRadius: '12px',
                          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                        }}
                        bodyStyle={{ padding: '20px' }}
                      >
                        <div style={{ marginBottom: '12px' }}>
                          <div style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center', 
                            marginBottom: '8px' 
                          }}>
                            <Text 
                              strong 
                              style={{
                                color: message.type === 'your_response' ? '#1e40af' : '#374151',
                                fontSize: '14px',
                                textTransform: 'uppercase',
                                letterSpacing: '0.5px'
                              }}
                            >
                              {message.type === 'your_response' ? 'Your Response' : 'Developer Response'}
                            </Text>
                            {message.timestamp && (
                              <Text type="secondary" style={{ fontSize: '12px' }}>
                                {message.timestamp}
                              </Text>
                            )}
                          </div>
                          <Title 
                            level={5} 
                            style={{ 
                              margin: '0 0 16px 0',
                              color: '#1f2937',
                              fontSize: '16px',
                              fontWeight: 600
                            }}
                          >
                            {message.subject}
                          </Title>
                        </div>
                        <Text 
                          style={{ 
                            whiteSpace: 'pre-line',
                            lineHeight: '1.6',
                            color: '#374151',
                            fontSize: '14px'
                          }}
                        >
                          {message.content}
                        </Text>
                        {message.type === 'developer_response' && (
                          <div style={{ 
                            marginTop: '20px', 
                            paddingTop: '16px', 
                            borderTop: '1px solid #f3f4f6' 
                          }}>
                            <Button 
                              type="primary" 
                              style={{
                                backgroundColor: '#7c3aed',
                                borderColor: '#7c3aed',
                                borderRadius: '6px'
                              }}
                              onClick={() => setIsComposing(true)}
                            >
                              Respond
                            </Button>
                          </div>
                        )}
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div style={{ 
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%'
                  }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{
                        width: '80px',
                        height: '80px',
                        background: '#fff',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 24px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                        border: '1px solid #f0f0f0'
                      }}>
                        <MessageOutlined style={{ fontSize: '32px', color: '#6b7280' }} />
                      </div>
                      <Title level={4} style={{ color: '#1f2937', marginBottom: '8px' }}>
                        No messages yet
                      </Title>
                      <Text type="secondary" style={{ maxWidth: '400px', display: 'block' }}>
                        Start a conversation with {selectedContact.name}
                      </Text>
                    </div>
                  </div>
                )}
              </div>

              </div>
            )
          ) : (
            // Empty State
            <div style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#f9fafb'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: '#fff',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  border: '1px solid #f0f0f0'
                }}>
                  <MessageOutlined style={{ fontSize: '32px', color: '#6b7280' }} />
                </div>
                <Title level={3} style={{ color: '#1f2937', marginBottom: '8px' }}>
                  Select a chat
                </Title>
                <Text type="secondary" style={{ maxWidth: '400px', display: 'block' }}>
                  Select a chat to start a conversation with the developers.
                </Text>
              </div>
            </div>
          )}

        {/* Footer */}
        <div style={{
          background: '#fff',
          borderTop: '1px solid #f0f0f0',
          padding: '16px 24px',
          textAlign: 'center'
        }}>
          <Text type="secondary" style={{ fontSize: '14px' }}>
            Copyright 2025© <Text strong style={{ color: '#3b82f6' }}>PropMap</Text> All Rights Reserved.
          </Text>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;

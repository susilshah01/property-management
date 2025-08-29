import { Card, Badge, Typography } from 'antd';

const { Text } = Typography;

interface Notification {
  id: string;
  type: "inquiry" | "payment" | "due-payment";
  title: string;
  description: string;
  time: string;
  isNew?: boolean;
}

const notifications: Notification[] = [
  {
    id: "1",
    type: "inquiry",
    title: "New Inquiry Received",
    description: "A user has shown interest in your property.",
    time: "8:30 AM",
    isNew: true,
  },
  {
    id: "2",
    type: "payment",
    title: "Payment Received",
    description: "You have received your payment from John Doe.",
    time: "6:58 AM",
    isNew: true,
  },
  {
    id: "3",
    type: "due-payment",
    title: "Due Payment Received",
    description: "You have received your due payment from Fatima Roy.",
    time: "9:07 PM",
    isNew: true,
  },
];

const thisWeekNotifications: Notification[] = [
  {
    id: "4",
    type: "inquiry",
    title: "New Inquiry Received",
    description: "A user has shown interest in your property.",
    time: "8:30 AM",
  },
  {
    id: "5",
    type: "payment",
    title: "Payment Received",
    description: "You have received your payment from John Doe.",
    time: "6:58 AM",
  },
];

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "inquiry":
      return (
        <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#2563eb' }}>
          person
        </span>
      );
    case "payment":
      return (
        <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#059669' }}>
          payments
        </span>
      );
    case "due-payment":
      return (
        <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#dc2626' }}>
          schedule
        </span>
      );
    default:
      return (
        <span className="material-symbols-outlined" style={{ fontSize: 20, color: '#6b7280' }}>
          person
        </span>
      );
  }
};

const getNotificationBgColor = (type: string) => {
  switch (type) {
    case "inquiry":
      return "#eff6ff";
    case "payment":
      return "#ecfdf5";
    case "due-payment":
      return "#fef2f2";
    default:
      return "#f9fafb";
  }
};

export function NotificationsPanel() {
  const newCount = notifications.filter((n) => n.isNew).length;

  return (
    <Card
      style={{
        width: 320,
        padding: 0,
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        border: 'none',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 16,
          borderBottom: '1px solid #f0f0f0',
        }}
      >
        <Text strong style={{ fontSize: 16, color: '#1f2937' }}>
          Notifications
        </Text>
        <Badge
          count={`${newCount} New`}
          style={{
            backgroundColor: '#7c3aed',
            color: 'white',
            fontSize: 12,
            fontWeight: 500,
            padding: '4px 8px',
            borderRadius: 12,
          }}
        />
      </div>

      <div style={{ maxHeight: 384, overflowY: 'auto' }}>
        {/* New Notifications */}
        <div style={{ padding: 16 }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: '#6b7280',
              marginBottom: 12,
              display: 'block',
            }}
          >
            New
          </Text>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {notifications.map((notification) => (
              <div
                key={notification.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  padding: 12,
                  borderRadius: 8,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f9fafb';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div
                  style={{
                    padding: 8,
                    borderRadius: '50%',
                    backgroundColor: getNotificationBgColor(notification.type),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {getNotificationIcon(notification.type)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Text
                      strong
                      style={{
                        fontSize: 14,
                        color: '#1f2937',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {notification.title}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#6b7280', marginLeft: 8 }}>
                      {notification.time}
                    </Text>
                  </div>
                  <Text style={{ fontSize: 14, color: '#6b7280', marginTop: 4, display: 'block' }}>
                    {notification.description}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* This Week Notifications */}
        <div
          style={{
            padding: 16,
            borderTop: '1px solid #f0f0f0',
            backgroundColor: 'rgba(249, 250, 251, 0.5)',
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: 500,
              color: '#6b7280',
              marginBottom: 12,
              display: 'block',
            }}
          >
            This week
          </Text>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {thisWeekNotifications.map((notification) => (
              <div
                key={notification.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                  padding: 12,
                  borderRadius: 8,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f3f4f6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div
                  style={{
                    padding: 8,
                    borderRadius: '50%',
                    backgroundColor: getNotificationBgColor(notification.type),
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {getNotificationIcon(notification.type)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Text
                      strong
                      style={{
                        fontSize: 14,
                        color: '#1f2937',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {notification.title}
                    </Text>
                    <Text style={{ fontSize: 12, color: '#6b7280', marginLeft: 8 }}>
                      {notification.time}
                    </Text>
                  </div>
                  <Text style={{ fontSize: 14, color: '#6b7280', marginTop: 4, display: 'block' }}>
                    {notification.description}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

export default NotificationsPanel;

import {
  Layout,
  Menu,
  theme as antdTheme,
  Switch,
  Typography,
  Space,
  Input,
  Badge,
  Avatar,
  Select,
  Dropdown,
  Button,
} from 'antd';
import { NotificationsPanel } from '../../shared/components/NotificationsPanel/NotificationsPanel';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { useTheme } from '../../shared/theme/useTheme';
import { LanguageSwitcher } from '../../shared/i18n/LanguageSwitcher';
import { useAuth } from '../auth/useAuth';
import { Role } from '../auth/roles';

const { Sider, Header, Content } = Layout;

interface AppLayoutProps {
  collapsed?: boolean;
  children?: React.ReactNode;
}

const AppLayout = ({ collapsed: initialCollapsed = false, children }: AppLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { token } = antdTheme.useToken();
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(initialCollapsed);
  const [chatSidebarCollapsed, setChatSidebarCollapsed] = useState(true);

  // Check if we're on the chat page to determine initial collapsed state
  const isOnChatPage = location.pathname === '/chat';
  const shouldBeCollapsed = isOnChatPage ? chatSidebarCollapsed : sidebarCollapsed;

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/dashboard':
        return 'Dashboard';
      case '/listings':
        return 'Properties';
      case '/projects':
        return 'Projects';
      case '/add-project':
        return 'Add Project';
      case '/inquiries':
        return 'Inquiries';
      case '/chat':
        return 'Chat';
      case '/approvals':
        return 'Approvals';
      case '/commissions':
        return 'Commissions';
      case '/payments':
        return 'Payments';
      case '/developers-earning':
        return 'Developer Earnings';
      case '/account':
        return 'Account';
      default:
        return 'Property Management';
    }
  };

  const languageOptions = [
    {
      value: 'en',
      label: (
        <>
          <img
            src="https://flagcdn.com/gb.svg"
            alt="UK"
            width={20}
            height={14}
            style={{ borderRadius: 2, marginRight: 6 }}
          />{' '}
          ENG
        </>
      ),
    },
    {
      value: 'ar',
      label: (
        <>
          <img
            src="https://flagcdn.com/ae.svg"
            alt="UAE"
            width={20}
            height={14}
            style={{ borderRadius: 2, marginRight: 6 }}
          />{' '}
          AR
        </>
      ),
    },
    {
      value: 'fr',
      label: (
        <>
          <img
            src="https://flagcdn.com/fr.svg"
            alt="France"
            width={20}
            height={14}
            style={{ borderRadius: 2, marginRight: 6 }}
          />{' '}
          FR
        </>
      ),
    },
  ];

  const selected = useMemo(() => {
    if (location.pathname.startsWith('/listings')) return ['map'];
    if (location.pathname.startsWith('/approvals')) return ['approvals'];
    if (location.pathname.startsWith('/developers-earning')) return ['earnings'];
    if (location.pathname.startsWith('/payments')) return ['payments'];
    if (location.pathname.startsWith('/commissions')) return ['commissions'];
    if (location.pathname.startsWith('/map')) return ['map'];
    if (location.pathname.startsWith('/projects')) return ['projects'];
    if (location.pathname.startsWith('/add-project')) return ['add-project'];
    if (location.pathname.startsWith('/inquiries')) return ['inquiries'];
    if (location.pathname.startsWith('/account')) return ['account'];
    if (location.pathname === '/dashboard') return ['dashboard'];
    return [];
  }, [location.pathname]);

  const userMenuItems = [
    {
      key: 'profile',
      label: (
        <div style={{ padding: '8px 0' }}>
          <div style={{ fontWeight: 500 }}>{user?.name}</div>
          <div style={{ fontSize: '12px', color: '#6b7280', textTransform: 'capitalize' }}>
            {user?.role}
          </div>
        </div>
      ),
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'view-profile',
      label: (
        <NavLink to="/account" style={{ textDecoration: 'none' }}>
          <span
            className="material-symbols-outlined"
            style={{ verticalAlign: 'middle', marginRight: 8, fontSize: '18px' }}
          >
            person
          </span>
          View Profile
        </NavLink>
      ),
    },
    {
      key: 'logout',
      label: (
        <div onClick={logout} style={{ cursor: 'pointer' }}>
          <span
            className="material-symbols-outlined"
            style={{ verticalAlign: 'middle', marginRight: 8, fontSize: '18px' }}
          >
            logout
          </span>
          Logout
        </div>
      ),
    },
  ];

  const renderDeveloperMenu = (inlineCollapsed = false) => {
    const menuItems = inlineCollapsed
      ? [
          // Flat structure without groups when collapsed
          {
            key: 'dashboard',
            icon: <span className="material-symbols-outlined">dashboard</span>,
            label: (
              <NavLink to="/dashboard" style={{ textDecoration: 'none' }}>
                Dashboard
              </NavLink>
            ),
          },
          {
            key: 'map',
            icon: <span className="material-symbols-outlined">home</span>,
            label: (
              <NavLink to="/listings" style={{ textDecoration: 'none' }}>
                Properties
              </NavLink>
            ),
          },
          {
            key: 'projects',
            icon: <span className="material-symbols-outlined">apartment</span>,
            label: (
              <NavLink to="/projects" style={{ textDecoration: 'none' }}>
                Projects
              </NavLink>
            ),
          },
          {
            key: 'add-project',
            icon: <span className="material-symbols-outlined">add_home</span>,
            label: (
              <NavLink to="/add-project" style={{ textDecoration: 'none' }}>
                Add Project
              </NavLink>
            ),
          },
          {
            key: 'inquiries',
            icon: <span className="material-symbols-outlined">help</span>,
            label: (
              <NavLink to="/inquiries" style={{ textDecoration: 'none' }}>
                Inquiries
              </NavLink>
            ),
          },
        ]
      : [
          // Grouped structure when expanded
          {
            type: 'group' as const,
            key: 'grp-dashboard',
            label: (
              <span
                style={{
                  fontSize: 12,
                  color: '#6b7280',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  fontWeight: 500,
                }}
              >
                Dashboard
              </span>
            ),
            children: [
              {
                key: 'dashboard',
                icon: <span className="material-symbols-outlined">dashboard</span>,
                label: (
                  <NavLink to="/dashboard" style={{ textDecoration: 'none' }}>
                    Dashboard
                  </NavLink>
                ),
              },
            ],
          },
          {
            type: 'group' as const,
            key: 'grp-projects',
            label: (
              <span
                style={{
                  fontSize: 12,
                  color: '#6b7280',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  fontWeight: 500,
                }}
              >
                Projects
              </span>
            ),
            children: [
              {
                key: 'map',
                icon: <span className="material-symbols-outlined">home</span>,
                label: (
                  <NavLink to="/listings" style={{ textDecoration: 'none' }}>
                    Properties
                  </NavLink>
                ),
              },
              {
                key: 'projects',
                icon: <span className="material-symbols-outlined">apartment</span>,
                label: (
                  <NavLink to="/projects" style={{ textDecoration: 'none' }}>
                    Projects
                  </NavLink>
                ),
              },
              {
                key: 'add-project',
                icon: <span className="material-symbols-outlined">add_home</span>,
                label: (
                  <NavLink to="/add-project" style={{ textDecoration: 'none' }}>
                    Add Project
                  </NavLink>
                ),
              },
            ],
          },
          {
            type: 'group' as const,
            key: 'grp-customer',
            label: (
              <span
                style={{
                  fontSize: 12,
                  color: '#6b7280',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  fontWeight: 500,
                }}
              >
                Customer
              </span>
            ),
            children: [
              {
                key: 'inquiries',
                icon: <span className="material-symbols-outlined">help</span>,
                label: (
                  <NavLink to="/inquiries" style={{ textDecoration: 'none' }}>
                    Inquiries
                  </NavLink>
                ),
              },
            ],
          },
        ];

    return (
      <Menu
        mode="inline"
        selectable
        inlineCollapsed={inlineCollapsed}
        defaultOpenKeys={inlineCollapsed ? [] : ['grp-dashboard', 'grp-projects', 'grp-customer']}
        selectedKeys={selected}
        style={{ border: 'none', background: 'transparent' }}
        items={menuItems}
      />
    );
  };

  const renderSuperadminMenu = (inlineCollapsed = false) => {
    const menuItems = inlineCollapsed
      ? [
          // Flat structure without groups when collapsed
          {
            key: 'dashboard',
            icon: <span className="material-symbols-outlined">dashboard</span>,
            label: (
              <NavLink to="/dashboard" style={{ textDecoration: 'none' }}>
                Dashboard
              </NavLink>
            ),
          },
          {
            key: 'map',
            icon: <span className="material-symbols-outlined">home</span>,
            label: (
              <NavLink to="/listings" style={{ textDecoration: 'none' }}>
                Properties
              </NavLink>
            ),
          },
          {
            key: 'approvals',
            icon: <span className="material-symbols-outlined">approval</span>,
            label: (
              <NavLink to="/approvals" style={{ textDecoration: 'none' }}>
                Approvals
              </NavLink>
            ),
          },
          {
            key: 'projects',
            icon: <span className="material-symbols-outlined">apartment</span>,
            label: (
              <NavLink to="/projects" style={{ textDecoration: 'none' }}>
                Projects
              </NavLink>
            ),
          },
          {
            key: 'commissions',
            icon: <span className="material-symbols-outlined">payments</span>,
            label: (
              <NavLink to="/commissions" style={{ textDecoration: 'none' }}>
                Commissions
              </NavLink>
            ),
          },
          {
            key: 'inquiries',
            icon: <span className="material-symbols-outlined">help</span>,
            label: (
              <NavLink to="/inquiries" style={{ textDecoration: 'none' }}>
                Inquiries
              </NavLink>
            ),
          },
        ]
      : [
          // Grouped structure when expanded
          {
            type: 'group' as const,
            key: 'grp-dev',
            label: (
              <span
                style={{
                  fontSize: 12,
                  color: '#6b7280',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  fontWeight: 500,
                }}
              >
                Developers
              </span>
            ),
            children: [
              {
                key: 'dashboard',
                icon: <span className="material-symbols-outlined">dashboard</span>,
                label: (
                  <NavLink to="/dashboard" style={{ textDecoration: 'none' }}>
                    Dashboard
                  </NavLink>
                ),
              },
              {
                key: 'map',
                icon: <span className="material-symbols-outlined">home</span>,
                label: (
                  <NavLink to="/listings" style={{ textDecoration: 'none' }}>
                    Properties
                  </NavLink>
                ),
              },
              {
                key: 'approvals',
                icon: <span className="material-symbols-outlined">approval</span>,
                label: (
                  <NavLink to="/approvals" style={{ textDecoration: 'none' }}>
                    Approvals
                  </NavLink>
                ),
              },
            ],
          },
          {
            type: 'group' as const,
            key: 'grp-proj',
            label: (
              <span
                style={{
                  fontSize: 12,
                  color: '#6b7280',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  fontWeight: 500,
                }}
              >
                Projects
              </span>
            ),
            children: [
              {
                key: 'projects',
                icon: <span className="material-symbols-outlined">apartment</span>,
                label: (
                  <NavLink to="/projects" style={{ textDecoration: 'none' }}>
                    Projects
                  </NavLink>
                ),
              },
            ],
          },
          {
            type: 'group' as const,
            key: 'grp-fin',
            label: (
              <span
                style={{
                  fontSize: 12,
                  color: '#6b7280',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  fontWeight: 500,
                }}
              >
                Financial
              </span>
            ),
            children: [
              {
                key: 'commissions',
                icon: <span className="material-symbols-outlined">payments</span>,
                label: (
                  <NavLink to="/commissions" style={{ textDecoration: 'none' }}>
                    Commissions
                  </NavLink>
                ),
              },
              {
                key: 'payments',
                icon: <span className="material-symbols-outlined">account_balance</span>,
                label: (
                  <NavLink to="/payments" style={{ textDecoration: 'none' }}>
                    Payments
                  </NavLink>
                ),
              },
              {
                key: 'developers-earning',
                icon: <span className="material-symbols-outlined">trending_up</span>,
                label: (
                  <NavLink to="/developers-earning" style={{ textDecoration: 'none' }}>
                    Developer Earnings
                  </NavLink>
                ),
              },
            ],
          },
          {
            type: 'group' as const,
            key: 'grp-cust',
            label: (
              <span
                style={{
                  fontSize: 12,
                  color: '#6b7280',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  fontWeight: 500,
                }}
              >
                Customer
              </span>
            ),
            children: [
              {
                key: 'inquiries',
                icon: <span className="material-symbols-outlined">help</span>,
                label: (
                  <NavLink to="/inquiries" style={{ textDecoration: 'none' }}>
                    Inquiries
                  </NavLink>
                ),
              },
            ],
          },
        ];

    return (
      <Menu
        mode="inline"
        selectable
        inlineCollapsed={inlineCollapsed}
        defaultOpenKeys={inlineCollapsed ? [] : ['grp-dev', 'grp-proj', 'grp-fin', 'grp-cust']}
        selectedKeys={selected}
        style={{ border: 'none', background: 'transparent' }}
        items={menuItems}
      />
    );
  };

  const siderWidth = shouldBeCollapsed ? 64 : 280;

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        width={280}
        collapsedWidth={64}
        collapsed={shouldBeCollapsed}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          background: '#fff',
          borderRight: '1px solid #eef0f3',
          zIndex: 1000,
          transition: 'all 0.2s',
        }}
      >
        <div style={{ padding: '16px 8px', borderBottom: '1px solid #eef0f3' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: shouldBeCollapsed ? 'center' : 'flex-start',
              height: '32px',
            }}
          >
            {shouldBeCollapsed ? (
              <div
                style={{
                  width: 32,
                  height: 32,
                  background: '#7c3aed',
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '14px',
                }}
              >
                PM
              </div>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                <img
                  src="/logo.svg"
                  alt="PM Logo"
                  width={60}
                  height={60}
                  style={{ borderRadius: 8 }}
                />
              </div>
            )}
          </div>
        </div>
        <div
          style={{
            padding: '0 8px',
            height: 'calc(100vh - 80px)',
            overflowY: 'auto',
            overflowX: 'hidden',
          }}
        >
          {user?.role === Role.Superadmin
            ? renderSuperadminMenu(shouldBeCollapsed)
            : renderDeveloperMenu(shouldBeCollapsed)}
        </div>
      </Sider>
      <Layout style={{ marginLeft: siderWidth }}>
        <Header
          style={{
            background: '#fff',
            borderBottom: '1px solid #eef0f3',
            paddingInline: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            position: 'fixed',
            top: 0,
            right: 0,
            left: siderWidth,
            zIndex: 99,
            height: 64,
            transition: 'left 0.2s',
          }}
        >
          <button
            onClick={() => {
              if (isOnChatPage) {
                setChatSidebarCollapsed(!chatSidebarCollapsed);
              } else {
                setSidebarCollapsed(!sidebarCollapsed);
              }
            }}
            style={{
              padding: 8,
              border: 'none',
              background: 'transparent',
              borderRadius: 8,
              cursor: 'pointer',
            }}
          >
            <span className="material-symbols-outlined pm-icon">menu</span>
          </button>
          <Input
            className="pm-header-search"
            placeholder="Search"
            prefix={
              <span className="material-symbols-outlined" style={{ color: '#6b7280' }}>
                search
              </span>
            }
            allowClear
          />
          <div
            style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}
            className="pm-header-right"
          >
            <Select
              defaultValue="en"
              style={{ width: 120 }}
              options={languageOptions}
              dropdownStyle={{ minWidth: 140 }}
            />

            <Dropdown
              overlay={<NotificationsPanel />}
              trigger={['click']}
              placement="bottomRight"
              arrow
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 40,
                  height: 40,
                  cursor: 'pointer',
                }}
              >
                <Badge dot offset={[-2, 2]}>
                  <span
                    className="material-symbols-outlined pm-icon"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    notifications
                  </span>
                </Badge>
              </div>
            </Dropdown>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 40,
                height: 40,
              }}
            >
              <Badge dot offset={[-2, 2]} color="#059669">
                <NavLink
                  to="/chat"
                  style={{
                    textDecoration: 'none',
                    color: 'inherit',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span className="material-symbols-outlined pm-icon">chat</span>
                </NavLink>
              </Badge>
            </div>

            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
              <Avatar
                size={32}
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"
                style={{ cursor: 'pointer' }}
              />
            </Dropdown>
          </div>
        </Header>
        <Content
          style={{
            marginTop: 64,
            padding: isOnChatPage ? 0 : 24,
            background: '#ffffff',
            minHeight: 'calc(100vh - 64px)',
            height: 'calc(100vh - 64px)',
            overflow: 'auto',
            overflowX: 'hidden',
          }}
        >
          {children || <Outlet />}
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout;

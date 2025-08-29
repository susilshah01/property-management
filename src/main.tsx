import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider, App as AntApp, theme as antdTheme } from 'antd';
import dayjs from 'dayjs';
import 'antd/dist/reset.css';
import './styles/global.css';
import './styles/antd-theme.less';
import App from './app/App';

dayjs.locale('en');

const queryClient = new QueryClient();

const Root = () => {
  const isDark = localStorage.getItem('pm-theme') === 'dark';
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#7A41F7',
          fontFamily: "'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif",
          fontSize: 14,
          fontSizeHeading1: 36,
          fontSizeHeading2: 30,
          fontSizeHeading3: 24,
          fontSizeHeading4: 20,
          fontSizeHeading5: 18,
          fontSizeLG: 16,
          fontSizeSM: 12,
          fontSizeXL: 20,
          lineHeight: 1.5,
          lineHeightHeading1: 1.2,
          lineHeightHeading2: 1.2,
          lineHeightHeading3: 1.3,
          lineHeightHeading4: 1.4,
          lineHeightHeading5: 1.5,
          borderRadiusLG: 12,
          colorBgLayout: '#F6F7FB'
        },
        components: {
          Layout: { 
            headerHeight: 64
          },
          Card: { 
            headerFontSize: 16, 
            headerHeight: 56, 
            paddingLG: 20,
            fontFamily: "'Poppins', sans-serif"
          },
          Button: { 
            controlHeight: 40, 
            borderRadius: 10,
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 500
          },
          Input: { 
            controlHeight: 40, 
            borderRadius: 10,
            fontFamily: "'Poppins', sans-serif"
          },
          Select: {
            fontFamily: "'Poppins', sans-serif"
          },
          Typography: {
            fontFamilyCode: "'Poppins', sans-serif",
            titleMarginBottom: 16,
            titleMarginTop: 16
          },
          Form: {
            labelFontSize: 14,
            labelColor: '#374151',
            labelRequiredMarkColor: '#ef4444'
          },
          Menu: {
            itemHeight: 44,
            fontFamily: "'Poppins', sans-serif"
          },
          Table: {
            fontFamily: "'Poppins', sans-serif",
            headerColor: '#374151',
            headerBg: '#f9fafb'
          },
          Modal: {
            fontFamily: "'Poppins', sans-serif",
            titleFontSize: 18
          },
          Drawer: {
            fontFamily: "'Poppins', sans-serif"
          },
          Tabs: {
            fontFamily: "'Poppins', sans-serif"
          },
          Steps: {
            fontFamily: "'Poppins', sans-serif"
          },
          Breadcrumb: {
            fontFamily: "'Poppins', sans-serif"
          },
          Pagination: {
            fontFamily: "'Poppins', sans-serif"
          }
        },
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm
      }}
    >
      <AntApp>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </QueryClientProvider>
      </AntApp>
    </ConfigProvider>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(<Root />);



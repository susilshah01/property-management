import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './layout/AppLayout';
import DeveloperDashboard from '../features/dashboard/DeveloperDashboard';
import NewDeveloperDashboard from '../features/dashboard/NewDeveloperDashboard';
import SuperadminDashboard from '../features/dashboard/SuperadminDashboard';
import CustomerDashboard from '../features/dashboard/CustomerDashboard';
import AllListings from '../features/listings/AllListings';
import ViewListing from '../features/listings/ViewListing';
import PropertyApprovals from '../features/approvals/PropertyApprovals';
import ViewPropertyApproval from '../features/approvals/ViewPropertyApproval';
import CommissionsReport from '../features/reports/CommissionsReport';
import PaymentHistory from '../features/reports/PaymentHistory';
import DevelopersEarning from '../features/reports/DevelopersEarning';
import DeveloperMapPage from '../features/map/DeveloperMapPage';
import Projects from '../features/projects/Projects';
import AddProject from '../features/projects/AddProject';
import Inquiries from '../features/inquiries/Inquiries';
import Account from '../features/account/Account';
import LoginPage from '../features/auth/LoginPage';
import { RegisterPage } from '../features/auth';
import { ChatInterface } from '../features/chat';
import { RequireRole } from './auth/RequireRole';
import { Role } from './auth/roles';
import { AppProviders } from './AppProviders';
import { useAuth } from './auth/useAuth';
import React from 'react';

const App = () => {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  );
};

// Main app content with authentication logic
const AppContent = () => {
  const { user } = useAuth();
  
  // If user is not authenticated, show login/register pages
  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  // If user is authenticated, show main app
  if (user?.role === Role.Customer) {
    return (
      <Routes>
        <Route path="/login" element={<Navigate to="/map" replace />} />
        <Route index element={<Navigate to="/map" replace />} />
        <Route path="/map" element={<CustomerDashboard />} />
        <Route path="*" element={<Navigate to="/map" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<Navigate to="/dashboard" replace />} />
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<RoleDashboard />} />
        <Route path="/listings" element={<AllListings />} />
        <Route path="/listings/:id" element={<ViewListing />} />
        <Route path="/approvals" element={<PropertyApprovals />} />
        <Route path="/approvals/:id" element={<ViewPropertyApproval />} />
        <Route path="/commissions" element={<CommissionsReport />} />
        <Route path="/payments" element={<PaymentHistory />} />
        <Route path="/developers-earning" element={<DevelopersEarning />} />
        <Route path="/map" element={<RoleBasedMap />} />
        <Route path="/projects" element={<Projects />} />
        <Route
          path="/add-project"
          element={
            <RequireRole roles={[Role.Developer, Role.Superadmin]}>
              <AddProject />
            </RequireRole>
          }
        />
        <Route path="/inquiries" element={<Inquiries />} />
        <Route path="/account" element={<Account />} />
      </Route>
      {/* Chat route with AppLayout */}
      <Route path="/chat" element={<AppLayout><ChatInterface /></AppLayout>} />
    </Routes>
  );
};

// Role-based dashboard switcher
const RoleDashboard = () => {
  const { user } = useAuth();
  switch (user?.role) {
    case Role.Superadmin:
      return <DeveloperDashboard />; // Current DeveloperDashboard is actually Superadmin UI
    case Role.Customer:
      return <CustomerDashboard />;
    case Role.Developer:
    default:
      return <NewDeveloperDashboard />; // New Developer dashboard with stats and charts
  }
};

// Role-based map switcher
const RoleBasedMap = () => {
  const { user } = useAuth();
  switch (user?.role) {
    case Role.Customer:
      return <CustomerDashboard />; // Customer gets the complex map with property details
    case Role.Developer:
    case Role.Superadmin:
    default:
      return <DeveloperMapPage />; // Developers get the simple map with just search and markers
  }
};


export default App;



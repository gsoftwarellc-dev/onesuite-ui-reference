import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner@2.0.3';
import { CommandPalette } from './components/CommandPalette';
import { Login } from './components/pages/Login';
import { Signup } from './components/pages/Signup';
import { ForgotPassword } from './components/pages/ForgotPassword';
import { ResetPassword } from './components/pages/ResetPassword';
import { ConsultantDashboard } from './components/pages/ConsultantDashboard';
import { SubmitCommission } from './components/pages/SubmitCommission';
import { ManagerDashboard } from './components/pages/ManagerDashboard';
import { FinanceDashboard } from './components/pages/FinanceDashboard';
import { DirectorDashboard } from './components/pages/DirectorDashboard';
import { ConsultantProfile } from './components/pages/ConsultantProfile';
import { Payslip } from './components/pages/Payslip';
import { UserManagement } from './components/pages/UserManagement';
import { ManagerSubmitCommission } from './components/pages/ManagerSubmitCommission';

export default function App() {
  return (
    <Router>
      <Toaster position="top-right" richColors />
      <CommandPalette />
      <div className="flex flex-col min-h-screen">
        <Routes>
          {/* Redirect root to login */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          {/* Authentication Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          
          {/* Dashboard Pages */}
          <Route path="/dashboard" element={<ConsultantDashboard />} />
          <Route path="/submit-commission" element={<SubmitCommission />} />
          <Route path="/manager-dashboard" element={<ManagerDashboard />} />
          <Route path="/manager-submit-commission" element={<ManagerSubmitCommission />} />
          <Route path="/finance-dashboard" element={<FinanceDashboard />} />
          <Route path="/director-dashboard" element={<DirectorDashboard />} />
          <Route path="/user-management" element={<UserManagement />} />
          <Route path="/profile" element={<ConsultantProfile />} />
          <Route path="/payslip" element={<Payslip />} />
          
          {/* Catch all - redirect to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </Router>
  );
}
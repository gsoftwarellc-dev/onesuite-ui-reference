import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Upload, FileText, User, Users, Crown, Building2 } from 'lucide-react';

interface NavItem {
  icon: any;
  label: string;
  path: string;
}

export function MobileBottomNav({ role }: { role: 'consultant' | 'manager' | 'director' | 'finance' }) {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems: Record<string, NavItem[]> = {
    consultant: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
      { icon: Upload, label: 'Submit', path: '/submit-commission' },
      { icon: FileText, label: 'Payslip', path: '/payslip' },
      { icon: User, label: 'Profile', path: '/profile' },
    ],
    manager: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/manager-dashboard' },
      { icon: Upload, label: 'Submit', path: '/manager-submit-commission' },
      { icon: Users, label: 'Team', path: '/manager-dashboard' },
      { icon: User, label: 'Profile', path: '/profile' },
    ],
    director: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/director-dashboard' },
      { icon: Crown, label: 'Approve', path: '/director-dashboard' },
      { icon: FileText, label: 'Reports', path: '/director-dashboard' },
      { icon: User, label: 'Profile', path: '/profile' },
    ],
    finance: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/finance-dashboard' },
      { icon: Building2, label: 'Authorize', path: '/finance-dashboard' },
      { icon: Users, label: 'Users', path: '/user-management' },
      { icon: User, label: 'Profile', path: '/profile' },
    ],
  };

  const items = navItems[role] || navItems.consultant;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-[#262626] border-t border-gray-200 dark:border-gray-700 z-40 print:hidden">
      <div className="grid grid-cols-4 h-16">
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                isActive
                  ? 'text-[#F4323D]'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

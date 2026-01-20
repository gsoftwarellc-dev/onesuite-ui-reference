import { useNavigate } from 'react-router-dom';
import { User, Shield, Building2, Users, Crown } from 'lucide-react';

export function RoleSwitcher() {
  const navigate = useNavigate();

  const roles = [
    {
      name: 'Consultant',
      path: '/dashboard',
      icon: User,
      color: 'bg-green-500',
    },
    {
      name: 'Manager',
      path: '/manager-dashboard',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      name: 'Director',
      path: '/director-dashboard',
      icon: Crown,
      color: 'bg-orange-500',
    },
    {
      name: 'Finance/Admin',
      path: '/finance-dashboard',
      icon: Building2,
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 print:hidden">
      <div className="bg-white rounded-lg shadow-2xl border-2 border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-3 pb-3 border-b border-gray-200">
          <Shield className="w-4 h-4 text-[#F4323D]" />
          <span className="text-xs uppercase tracking-wider text-gray-600">
            Prototype Role Switcher
          </span>
        </div>
        <div className="flex flex-col gap-2">
          {roles.map((role) => (
            <button
              key={role.path}
              onClick={() => navigate(role.path)}
              className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-left group"
            >
              <div className={`w-8 h-8 ${role.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <role.icon className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm text-gray-700 group-hover:text-gray-900">
                {role.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
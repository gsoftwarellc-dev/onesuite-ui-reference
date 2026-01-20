import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Command, Home, DollarSign, Users, FileText, Settings, BarChart3, User, Crown, Building2 } from 'lucide-react';

interface Command {
  id: string;
  label: string;
  icon: any;
  action: () => void;
  category: string;
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const commands: Command[] = [
    {
      id: 'login',
      label: 'Go to Login',
      icon: Home,
      action: () => navigate('/login'),
      category: 'Navigation',
    },
    {
      id: 'consultant-dashboard',
      label: 'Consultant Dashboard',
      icon: User,
      action: () => navigate('/dashboard'),
      category: 'Dashboards',
    },
    {
      id: 'manager-dashboard',
      label: 'Manager Dashboard',
      icon: Users,
      action: () => navigate('/manager-dashboard'),
      category: 'Dashboards',
    },
    {
      id: 'director-dashboard',
      label: 'Director Dashboard',
      icon: Crown,
      action: () => navigate('/director-dashboard'),
      category: 'Dashboards',
    },
    {
      id: 'finance-dashboard',
      label: 'Finance Dashboard',
      icon: Building2,
      action: () => navigate('/finance-dashboard'),
      category: 'Dashboards',
    },
    {
      id: 'submit-commission',
      label: 'Submit New Commission',
      icon: DollarSign,
      action: () => navigate('/submit-commission'),
      category: 'Actions',
    },
    {
      id: 'manager-submit-commission',
      label: 'Manager: Submit Commission',
      icon: DollarSign,
      action: () => navigate('/manager-submit-commission'),
      category: 'Actions',
    },
    {
      id: 'payslip',
      label: 'View Payslip',
      icon: FileText,
      action: () => navigate('/payslip'),
      category: 'Documents',
    },
    {
      id: 'user-management',
      label: 'User Management',
      icon: Settings,
      action: () => navigate('/user-management'),
      category: 'Settings',
    },
    {
      id: 'profile',
      label: 'My Profile',
      icon: User,
      action: () => navigate('/profile'),
      category: 'Settings',
    },
  ];

  const filteredCommands = commands.filter((command) =>
    command.label.toLowerCase().includes(search.toLowerCase())
  );

  const groupedCommands = filteredCommands.reduce((acc, command) => {
    if (!acc[command.category]) {
      acc[command.category] = [];
    }
    acc[command.category].push(command);
    return acc;
  }, {} as Record<string, Command[]>);

  const handleCommand = (command: Command) => {
    command.action();
    setIsOpen(false);
    setSearch('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 print:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />

      {/* Command Palette */}
      <div className="relative w-full max-w-2xl mx-4 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-200">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-4 border-b border-gray-200">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search for commands..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400"
            autoFocus
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs text-gray-500 bg-gray-100 rounded border border-gray-300">
            <Command className="w-3 h-3" />K
          </kbd>
        </div>

        {/* Commands List */}
        <div className="max-h-96 overflow-y-auto p-2">
          {Object.keys(groupedCommands).length === 0 ? (
            <div className="py-12 text-center text-gray-500">
              <p>No commands found</p>
            </div>
          ) : (
            Object.entries(groupedCommands).map(([category, items]) => (
              <div key={category} className="mb-4 last:mb-0">
                <div className="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {category}
                </div>
                <div className="space-y-1">
                  {items.map((command) => (
                    <button
                      key={command.id}
                      onClick={() => handleCommand(command)}
                      className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-100 transition-colors text-left group"
                    >
                      <div className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-lg group-hover:bg-[#F4323D] group-hover:text-white transition-colors">
                        <command.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm text-gray-900">
                        {command.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-white rounded border border-gray-300">↑↓</kbd>
                Navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-white rounded border border-gray-300">Enter</kbd>
                Select
              </span>
            </div>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-white rounded border border-gray-300">Esc</kbd>
              Close
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
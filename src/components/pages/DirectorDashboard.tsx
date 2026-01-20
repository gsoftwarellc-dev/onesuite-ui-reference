import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner@2.0.3';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {
  Users,
  CheckCircle,
  XCircle,
  Clock,
  Shield,
  LayoutDashboard,
  User,
  LogOut,
  Bell,
  Search,
  ChevronDown,
  TrendingUp,
  AlertCircle,
  FileText,
  BarChart3,
} from 'lucide-react';
import logo from 'figma:asset/b7cb3e61816135762420d6768d19d3737c91e925.png';
import { RoleSwitcher } from '../RoleSwitcher';
import { StatusFlow } from '../StatusFlow';
import { StatusActionButton } from '../StatusActionButton';

type CommissionStatus = 'pending' | 'authorized' | 'approved' | 'paid' | 'rejected';

interface Commission {
  id: string;
  date: string;
  consultant: string;
  consultantId: string;
  team: string;
  productType: string;
  grossRevenue: number;
  commissionAmount: number;
  status: CommissionStatus;
  authorizedBy?: string;
  authorizedDate?: string;
}

export function DirectorDashboard() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<'dashboard' | 'review' | 'reports' | 'profile'>('dashboard');
  const [selectedFilter, setSelectedFilter] = useState('authorized');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedCommission, setSelectedCommission] = useState<Commission | null>(null);

  // Chart data
  const approvalTrendData = [
    { month: 'Jul', approved: 145, rejected: 8 },
    { month: 'Aug', approved: 158, rejected: 12 },
    { month: 'Sep', approved: 142, rejected: 6 },
    { month: 'Oct', approved: 167, rejected: 9 },
    { month: 'Nov', approved: 153, rejected: 7 },
    { month: 'Dec', approved: 178, rejected: 10 },
  ];

  const teamPerformanceData = [
    { name: 'Advisory A', total: 285400 },
    { name: 'Advisory B', total: 312800 },
    { name: 'Strategy A', total: 396700 },
    { name: 'Strategy B', total: 268900 },
  ];

  const statusDistribution = [
    { name: 'Pending Auth', value: 42, color: '#F59E0B' },
    { name: 'Awaiting Approval', value: 18, color: '#3B82F6' },
    { name: 'Approved', value: 28, color: '#10B981' },
    { name: 'Paid', value: 156, color: '#8B5CF6' },
  ];

  // Mock data
  const stats = [
    {
      icon: Shield,
      label: 'Awaiting Approval',
      value: '18',
      subtext: 'Authorized commissions',
      color: 'bg-blue-500',
    },
    {
      icon: CheckCircle,
      label: 'Approved This Month',
      value: 'S$234,500',
      subtext: '156 commissions',
      color: 'bg-green-500',
    },
    {
      icon: TrendingUp,
      label: 'Approval Rate',
      value: '96.2%',
      subtext: '+2.4% from last month',
      color: 'bg-purple-500',
    },
    {
      icon: Users,
      label: 'Active Teams',
      value: '4',
      subtext: 'All performing well',
      color: 'bg-orange-500',
    },
  ];

  const commissions: Commission[] = [
    {
      id: 'COM-2026-010',
      date: '05/01/2026',
      consultant: 'John Doe',
      consultantId: 'EMP-001',
      team: 'Advisory Team A',
      productType: 'Personal Loan',
      grossRevenue: 25000,
      commissionAmount: 2500,
      status: 'authorized',
      authorizedBy: 'Finance Admin',
      authorizedDate: '05/01/2026',
    },
    {
      id: 'COM-2026-011',
      date: '05/01/2026',
      consultant: 'Jane Smith',
      consultantId: 'EMP-002',
      team: 'Advisory Team A',
      productType: 'Trade',
      grossRevenue: 18000,
      commissionAmount: 1800,
      status: 'authorized',
      authorizedBy: 'Finance Admin',
      authorizedDate: '05/01/2026',
    },
    {
      id: 'COM-2026-012',
      date: '04/01/2026',
      consultant: 'Mike Johnson',
      consultantId: 'EMP-003',
      team: 'Strategy Team B',
      productType: 'E-Financing',
      grossRevenue: 50000,
      commissionAmount: 5000,
      status: 'authorized',
      authorizedBy: 'Finance Admin',
      authorizedDate: '04/01/2026',
    },
    {
      id: 'COM-2026-008',
      date: '03/01/2026',
      consultant: 'Sarah Williams',
      consultantId: 'EMP-004',
      team: 'Advisory Team B',
      productType: 'WCL',
      grossRevenue: 32000,
      commissionAmount: 3200,
      status: 'approved',
      authorizedBy: 'Finance Admin',
      authorizedDate: '03/01/2026',
    },
    {
      id: 'COM-2026-007',
      date: '02/01/2026',
      consultant: 'Robert Brown',
      consultantId: 'EMP-005',
      team: 'Strategy Team A',
      productType: 'Factoring',
      grossRevenue: 15000,
      commissionAmount: 1500,
      status: 'approved',
      authorizedBy: 'Finance Admin',
      authorizedDate: '02/01/2026',
    },
    {
      id: 'COM-2025-234',
      date: '28/12/2025',
      consultant: 'Emily Zhang',
      consultantId: 'EMP-006',
      team: 'Advisory Team A',
      productType: 'BTL',
      grossRevenue: 21000,
      commissionAmount: 2100,
      status: 'paid',
      authorizedBy: 'Finance Admin',
      authorizedDate: '28/12/2025',
    },
  ];

  const notifications = [
    {
      id: 1,
      message: '18 commissions awaiting your approval',
      time: '10 minutes ago',
      read: false,
    },
    {
      id: 2,
      message: 'Finance authorized 3 new commissions',
      time: '1 hour ago',
      read: false,
    },
    {
      id: 3,
      message: 'Monthly director report is ready',
      time: '2 hours ago',
      read: true,
    },
  ];

  const filteredCommissions = commissions.filter(commission => {
    const matchesStatus = selectedFilter === 'all' || commission.status === selectedFilter;
    const matchesSearch = 
      commission.consultant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      commission.productType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      commission.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesStatus && matchesSearch;
  });

  const getStatusBadge = (status: CommissionStatus) => {
    const baseClasses = 'px-3 py-1 rounded-full text-xs inline-flex items-center gap-1';
    switch (status) {
      case 'pending':
        return (
          <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>
            <Clock className="w-3 h-3" />
            Pending
          </span>
        );
      case 'authorized':
        return (
          <span className={`${baseClasses} bg-blue-100 text-blue-800`}>
            <Shield className="w-3 h-3" />
            Authorized
          </span>
        );
      case 'approved':
        return (
          <span className={`${baseClasses} bg-green-100 text-green-800`}>
            <CheckCircle className="w-3 h-3" />
            Approved
          </span>
        );
      case 'paid':
        return (
          <span className={`${baseClasses} bg-purple-100 text-purple-800`}>
            <CheckCircle className="w-3 h-3" />
            Paid
          </span>
        );
      case 'rejected':
        return (
          <span className={`${baseClasses} bg-red-100 text-red-800`}>
            <XCircle className="w-3 h-3" />
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  const handleApprove = (id: string) => {
    toast.success(`Commission ${id} approved successfully`);
  };

  const handleReject = (id: string) => {
    toast.error(`Commission ${id} rejected`);
  };

  const handleLogout = () => {
    navigate('/login');
  };

  const renderMainContent = () => {
    switch (activeView) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="text-2xl mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 mb-2">{stat.label}</div>
                  <div className="text-xs text-gray-500">{stat.subtext}</div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Approval Trend */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl mb-6">Approval Trend</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={approvalTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="month" 
                      stroke="#666"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis 
                      stroke="#666"
                      style={{ fontSize: '12px' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        padding: '8px 12px'
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="approved" 
                      stroke="#10B981" 
                      strokeWidth={3}
                      name="Approved"
                      dot={{ fill: '#10B981', r: 5 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="rejected" 
                      stroke="#EF4444" 
                      strokeWidth={3}
                      name="Rejected"
                      dot={{ fill: '#EF4444', r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Team Performance */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl mb-6">Team Performance</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={teamPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="name" 
                      stroke="#666"
                      style={{ fontSize: '12px' }}
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis 
                      stroke="#666"
                      style={{ fontSize: '12px' }}
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        padding: '8px 12px'
                      }}
                      formatter={(value: any) => [`S$${value.toLocaleString()}`, 'Total']}
                    />
                    <Bar dataKey="total" fill="#F4323D" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Commissions Awaiting Approval */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl">Commissions Requiring Approval</h2>
                  <div className="text-sm text-gray-600">
                    {filteredCommissions.length} commission(s)
                  </div>
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search commissions..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D]"
                    />
                  </div>

                  <div className="relative">
                    <select
                      value={selectedFilter}
                      onChange={(e) => setSelectedFilter(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-white appearance-none"
                    >
                      <option value="all">All Status</option>
                      <option value="authorized">Awaiting Approval</option>
                      <option value="approved">Approved</option>
                      <option value="paid">Paid</option>
                    </select>
                    <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F4F4F4]">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Consultant
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Team
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Product
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Status Flow
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredCommissions.map((commission) => (
                      <tr key={commission.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {commission.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {commission.date}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{commission.consultant}</div>
                          <div className="text-xs text-gray-500">{commission.consultantId}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {commission.team}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {commission.productType}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          S$ {commission.commissionAmount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <StatusFlow currentStatus={commission.status} size="sm" />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <StatusActionButton
                            currentStatus={commission.status}
                            userRole="director"
                            onApprove={() => handleApprove(commission.id)}
                            onReject={() => handleReject(commission.id)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredCommissions.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No commissions found</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'reports':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl mb-6">Director Reports</h2>
            <div className="text-center py-12">
              <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">
                Executive reports and analytics dashboard
              </p>
              <button
                onClick={() => setActiveView('dashboard')}
                className="bg-[#F4323D] text-white px-6 py-3 rounded-lg hover:bg-[#d62d37] transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl mb-6">Profile Settings</h2>
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">
                Profile customization will be available in Phase 2
              </p>
              <button
                onClick={() => setActiveView('dashboard')}
                className="bg-[#F4323D] text-white px-6 py-3 rounded-lg hover:bg-[#d62d37] transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F4]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="One Suite Advisory" className="h-12 w-auto" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => setActiveView('dashboard')}
                className={`transition-colors flex items-center gap-2 ${
                  activeView === 'dashboard' ? 'text-[#F4323D]' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <LayoutDashboard className="w-5 h-5" />
                <span>Dashboard</span>
              </button>
              <button
                onClick={() => setActiveView('reports')}
                className={`transition-colors flex items-center gap-2 ${
                  activeView === 'reports' ? 'text-[#F4323D]' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <BarChart3 className="w-5 h-5" />
                <span>Reports</span>
              </button>
            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-4">
              <RoleSwitcher />

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Bell className="w-6 h-6" />
                  {notifications.filter(n => !n.read).length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-[#F4323D] rounded-full"></span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                    <div className="p-4 border-b border-gray-200">
                      <h3 className="text-sm">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                            !notif.read ? 'bg-blue-50' : ''
                          }`}
                        >
                          <p className="text-sm text-gray-900 mb-1">{notif.message}</p>
                          <p className="text-xs text-gray-500">{notif.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <button
                onClick={() => setActiveView('profile')}
                className="flex items-center gap-3 hover:bg-gray-50 rounded-lg p-2 transition-colors"
              >
                <div className="w-10 h-10 bg-[#F4323D] rounded-full flex items-center justify-center text-white">
                  DR
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-sm text-gray-900">Director</p>
                  <p className="text-xs text-gray-600">Executive</p>
                </div>
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <LogOut className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderMainContent()}
      </main>
    </div>
  );
}

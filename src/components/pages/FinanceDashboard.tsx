import { StatusFlow } from '../StatusFlow';
import { StatusActionButton } from '../StatusActionButton';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner@2.0.3';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {
  Users,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  LayoutDashboard,
  FileText,
  User,
  LogOut,
  Bell,
  Search,
  Filter,
  ChevronDown,
  Download,
  Upload,
  Settings,
  CreditCard,
  TrendingUp,
  Calendar,
  Building2,
  Check,
  UserPlus,
  UserMinus,
  Edit2,
  Trash2,
  MoreVertical,
  AlertCircle,
} from 'lucide-react';
import logo from 'figma:asset/b7cb3e61816135762420d6768d19d3737c91e925.png';
import { RoleSwitcher } from '../RoleSwitcher';

type CommissionStatus = 'pending' | 'authorized' | 'approved' | 'paid' | 'rejected';

interface Commission {
  id: string;
  saleDate: string;
  submittedDate: string;
  consultant: string;
  consultantId: string;
  manager: string;
  team: string;
  client: string;
  service: string;
  contractValue: number;
  commissionRate: number;
  commissionAmount: number;
  status: CommissionStatus;
  approvedDate?: string;
  paidDate?: string;
  paymentRef?: string;
}

interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Consultant' | 'Finance';
  team: string;
  status: 'Active' | 'Inactive';
  lastLogin: string;
  commissionTotal?: number;
}

export function FinanceDashboard() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<'dashboard' | 'commissions' | 'payments' | 'users' | 'reports' | 'settings'>('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedCommissions, setSelectedCommissions] = useState<string[]>([]);
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState<SystemUser | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterTeam, setFilterTeam] = useState('all');
  const [filterConsultant, setFilterConsultant] = useState('all');
  const [filterDateRange, setFilterDateRange] = useState('all');

  // Chart data
  const monthlyPaymentData = [
    { month: 'Jul', paid: 195000, pending: 42000 },
    { month: 'Aug', paid: 208000, pending: 38000 },
    { month: 'Sep', paid: 198000, pending: 45000 },
    { month: 'Oct', paid: 224000, pending: 52000 },
    { month: 'Nov', paid: 218000, pending: 48000 },
    { month: 'Dec', paid: 234500, pending: 125400 },
  ];

  const paymentStatusData = [
    { name: 'Paid', value: 156, color: '#10B981' },
    { name: 'Approved', value: 28, color: '#3B82F6' },
    { name: 'Processing', value: 15, color: '#A855F7' },
    { name: 'Pending', value: 42, color: '#F59E0B' },
  ];

  // Mock data
  const stats = [
    {
      icon: DollarSign,
      label: 'Total Pending',
      value: 'S$125,400',
      subtext: '42 commissions',
      color: 'bg-yellow-500',
      trend: '+12%',
    },
    {
      icon: CheckCircle,
      label: 'Approved (Unpaid)',
      value: 'S$89,200',
      subtext: '28 commissions',
      color: 'bg-blue-500',
      trend: '+8%',
    },
    {
      icon: CreditCard,
      label: 'Paid This Month',
      value: 'S$234,500',
      subtext: '156 commissions',
      color: 'bg-green-500',
      trend: '+15%',
    },
    {
      icon: TrendingUp,
      label: 'Total This Quarter',
      value: 'S$682,100',
      subtext: '412 commissions',
      color: 'bg-purple-500',
      trend: '+18%',
    },
  ];

  const commissions: Commission[] = [
    {
      id: 'COM-2026-001',
      saleDate: '2026-01-03',
      submittedDate: '2026-01-03',
      consultant: 'John Doe',
      consultantId: 'EMP-001',
      manager: 'Sarah Manager',
      team: 'Advisory Team A',
      client: 'ABC Corporation',
      service: 'Financial Advisory',
      contractValue: 25000,
      commissionRate: 10,
      commissionAmount: 2500,
      status: 'pending',
    },
    {
      id: 'COM-2026-002',
      saleDate: '2026-01-02',
      submittedDate: '2026-01-02',
      consultant: 'Jane Smith',
      consultantId: 'EMP-002',
      manager: 'Sarah Manager',
      team: 'Advisory Team A',
      client: 'XYZ Enterprises',
      service: 'Tax Consultation',
      contractValue: 18000,
      commissionRate: 10,
      commissionAmount: 1800,
      status: 'approved',
      approvedDate: '2026-01-03',
    },
    {
      id: 'COM-2026-003',
      saleDate: '2026-01-02',
      submittedDate: '2026-01-02',
      consultant: 'Mike Johnson',
      consultantId: 'EMP-003',
      manager: 'Robert Manager',
      team: 'Strategy Team B',
      client: 'Tech Innovations Ltd',
      service: 'Business Strategy',
      contractValue: 50000,
      commissionRate: 10,
      commissionAmount: 5000,
      status: 'approved',
      approvedDate: '2026-01-03',
    },
    {
      id: 'COM-2025-234',
      saleDate: '2025-12-28',
      submittedDate: '2025-12-28',
      consultant: 'Sarah Williams',
      consultantId: 'EMP-004',
      manager: 'Sarah Manager',
      team: 'Advisory Team A',
      client: 'Global Solutions Ltd',
      service: 'Business Strategy',
      contractValue: 32000,
      commissionRate: 10,
      commissionAmount: 3200,
      status: 'paid',
      approvedDate: '2025-12-29',
      paidDate: '2026-01-01',
      paymentRef: 'PAY-2026-001',
    },
    {
      id: 'COM-2025-233',
      saleDate: '2025-12-27',
      submittedDate: '2025-12-27',
      consultant: 'Robert Brown',
      consultantId: 'EMP-005',
      manager: 'Robert Manager',
      team: 'Strategy Team B',
      client: 'Tech Innovations',
      service: 'Financial Advisory',
      contractValue: 15000,
      commissionRate: 10,
      commissionAmount: 1500,
      status: 'paid',
      approvedDate: '2025-12-28',
      paidDate: '2026-01-01',
      paymentRef: 'PAY-2026-002',
    },
    {
      id: 'COM-2025-232',
      saleDate: '2025-12-20',
      submittedDate: '2025-12-20',
      consultant: 'Emily Chen',
      consultantId: 'EMP-006',
      manager: 'Sarah Manager',
      team: 'Advisory Team A',
      client: 'Finance Partners',
      service: 'Audit Services',
      contractValue: 21000,
      commissionRate: 10,
      commissionAmount: 2100,
      status: 'processing',
      approvedDate: '2025-12-21',
    },
    {
      id: 'COM-2025-231',
      saleDate: '2025-12-15',
      submittedDate: '2025-12-15',
      consultant: 'David Lee',
      consultantId: 'EMP-007',
      manager: 'Robert Manager',
      team: 'Strategy Team B',
      client: 'Retail Group Inc',
      service: 'Tax Consultation',
      contractValue: 19000,
      commissionRate: 10,
      commissionAmount: 1900,
      status: 'paid',
      approvedDate: '2025-12-16',
      paidDate: '2026-01-01',
      paymentRef: 'PAY-2026-003',
    },
  ];

  const users: SystemUser[] = [
    {
      id: 'EMP-001',
      name: 'John Doe',
      email: 'john.doe@company.com',
      role: 'Consultant',
      team: 'Advisory Team A',
      status: 'Active',
      lastLogin: '2026-01-05 09:30',
      commissionTotal: 48500,
    },
    {
      id: 'EMP-002',
      name: 'Jane Smith',
      email: 'jane.smith@company.com',
      role: 'Consultant',
      team: 'Advisory Team A',
      status: 'Active',
      lastLogin: '2026-01-05 10:15',
      commissionTotal: 42300,
    },
    {
      id: 'EMP-003',
      name: 'Mike Johnson',
      email: 'mike.johnson@company.com',
      role: 'Consultant',
      team: 'Strategy Team B',
      status: 'Active',
      lastLogin: '2026-01-05 08:45',
      commissionTotal: 51200,
    },
    {
      id: 'MGR-001',
      name: 'Sarah Manager',
      email: 'sarah.manager@company.com',
      role: 'Manager',
      team: 'Advisory Team A',
      status: 'Active',
      lastLogin: '2026-01-05 09:00',
    },
    {
      id: 'MGR-002',
      name: 'Robert Manager',
      email: 'robert.manager@company.com',
      role: 'Manager',
      team: 'Strategy Team B',
      status: 'Active',
      lastLogin: '2026-01-05 08:30',
    },
    {
      id: 'ADM-001',
      name: 'Admin User',
      email: 'admin@company.com',
      role: 'Admin',
      team: 'Administration',
      status: 'Active',
      lastLogin: '2026-01-05 07:00',
    },
    {
      id: 'FIN-001',
      name: 'Finance User',
      email: 'finance@company.com',
      role: 'Finance',
      team: 'Finance',
      status: 'Active',
      lastLogin: '2026-01-05 08:00',
    },
  ];

  const notifications = [
    {
      id: 1,
      message: '12 new commissions awaiting approval',
      time: '10 minutes ago',
      read: false,
    },
    {
      id: 2,
      message: 'Payment batch PAY-2026-015 completed',
      time: '1 hour ago',
      read: false,
    },
    {
      id: 3,
      message: 'Monthly reconciliation report ready',
      time: '2 hours ago',
      read: true,
    },
  ];

  const getStatusBadge = (status: CommissionStatus) => {
    const baseClasses = 'px-2.5 py-1 rounded-full text-xs inline-flex items-center gap-1';
    switch (status) {
      case 'pending':
        return (
          <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>
            <Clock className="w-3 h-3" />
            Pending
          </span>
        );
      case 'approved':
        return (
          <span className={`${baseClasses} bg-blue-100 text-blue-800`}>
            <CheckCircle className="w-3 h-3" />
            Approved
          </span>
        );
      case 'paid':
        return (
          <span className={`${baseClasses} bg-green-100 text-green-800`}>
            <CreditCard className="w-3 h-3" />
            Paid
          </span>
        );
      case 'processing':
        return (
          <span className={`${baseClasses} bg-purple-100 text-purple-800`}>
            <AlertCircle className="w-3 h-3" />
            Processing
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

  const getRoleBadge = (role: string) => {
    const colors = {
      Admin: 'bg-red-100 text-red-800',
      Manager: 'bg-blue-100 text-blue-800',
      Consultant: 'bg-green-100 text-green-800',
      Finance: 'bg-purple-100 text-purple-800',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs ${colors[role as keyof typeof colors]}`}>
        {role}
      </span>
    );
  };

  const handleLogout = () => {
    navigate('/login');
  };

  const handleSelectCommission = (id: string) => {
    setSelectedCommissions((prev) =>
      prev.includes(id) ? prev.filter((cid) => cid !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedCommissions.length === filteredCommissions.length) {
      setSelectedCommissions([]);
    } else {
      setSelectedCommissions(filteredCommissions.map((c) => c.id));
    }
  };

  const handleBulkApprove = () => {
    toast.success(`${selectedCommissions.length} commission(s) authorized successfully`);
    setSelectedCommissions([]);
  };

  const handleBulkMarkPaid = () => {
    toast.success(`${selectedCommissions.length} commission(s) marked as paid`);
    setSelectedCommissions([]);
  };

  const handleAuthorize = (id: string) => {
    toast.success(`Commission ${id} authorized successfully`);
  };

  const handleMarkPaid = (id: string) => {
    toast.success(`Commission ${id} marked as paid successfully`);
  };

  const handleReject = (id: string) => {
    toast.error(`Commission ${id} rejected`);
  };

  const handleExportCSV = () => {
    console.log('Exporting to CSV');
  };

  const handleExportExcel = () => {
    console.log('Exporting to Excel');
  };

  const filteredCommissions = commissions.filter((commission) => {
    if (filterStatus !== 'all' && commission.status !== filterStatus) return false;
    if (filterTeam !== 'all' && commission.team !== filterTeam) return false;
    if (filterConsultant !== 'all' && commission.consultantId !== filterConsultant) return false;
    if (searchQuery && !Object.values(commission).some(val => 
      String(val).toLowerCase().includes(searchQuery.toLowerCase())
    )) return false;
    return true;
  });

  const filteredUsers = users.filter((user) => {
    if (searchQuery && !Object.values(user).some(val => 
      String(val).toLowerCase().includes(searchQuery.toLowerCase())
    )) return false;
    return true;
  });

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
                    <span className="text-xs text-green-600">{stat.trend}</span>
                  </div>
                  <div className="text-2xl mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 mb-1">{stat.label}</div>
                  <div className="text-xs text-gray-500">{stat.subtext}</div>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl mb-4">Payment Processing Queue</h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-900">Ready for Payment</p>
                      <p className="text-xs text-gray-600">28 approved commissions</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg text-blue-600">S$89,200</p>
                      <button className="text-xs text-blue-600 hover:text-blue-700">
                        Process →
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-900">In Processing</p>
                      <p className="text-xs text-gray-600">15 commissions</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg text-purple-600">S$42,300</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-900">Last Payment Batch</p>
                      <p className="text-xs text-gray-600">Processed Jan 1, 2026</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg text-gray-900">S$156,800</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl mb-4">Team Performance</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-gray-700">Advisory Team A</span>
                      <span className="text-gray-900">S$285,400</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-gray-700">Strategy Team B</span>
                      <span className="text-gray-900">S$396,700</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-gray-700">Total Commissions</span>
                      <span className="text-gray-900">S$682,100</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '82%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Monthly Payment Trends */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl">Monthly Payment Trends</h2>
                  <TrendingUp className="w-5 h-5 text-[#F4323D]" />
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyPaymentData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="month" 
                      stroke="#666"
                      style={{ fontSize: '12px' }}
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
                      formatter={(value: any) => `S$${value.toLocaleString()}`}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="paid" 
                      stroke="#10B981" 
                      strokeWidth={3}
                      dot={{ fill: '#10B981', r: 5 }}
                      activeDot={{ r: 7 }}
                      name="Paid"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="pending" 
                      stroke="#F59E0B" 
                      strokeWidth={3}
                      dot={{ fill: '#F59E0B', r: 5 }}
                      activeDot={{ r: 7 }}
                      name="Pending"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Payment Status Distribution */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl mb-6">Payment Status Distribution</h2>
                <div className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={paymentStatusData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {paymentStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#fff', 
                          border: '1px solid #e0e0e0',
                          borderRadius: '8px',
                          padding: '8px 12px'
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {paymentStatusData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-gray-700">{item.name}: {item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl">Recent Commissions</h2>
                  <button
                    onClick={() => setActiveView('commissions')}
                    className="text-[#F4323D] hover:text-[#d62d37] text-sm"
                  >
                    View All →
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F4F4F4]">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">ID</th>
                      <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Consultant</th>
                      <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Client</th>
                      <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Amount</th>
                      <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Status</th>
                      <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Date</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {commissions.slice(0, 5).map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {item.id}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm">
                          <div className="text-gray-900">{item.consultant}</div>
                          <div className="text-xs text-gray-500">{item.team}</div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">
                          {item.client}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          S${item.commissionAmount.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-600">
                          {item.submittedDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'commissions':
        return (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl">Master Commission Table</h2>
                <div className="flex gap-2">
                  <button
                    onClick={handleExportCSV}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    onClick={handleExportExcel}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export Excel</span>
                  </button>
                </div>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
                <div className="relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] text-sm"
                  />
                </div>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-white text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="processing">Processing</option>
                  <option value="paid">Paid</option>
                  <option value="rejected">Rejected</option>
                </select>

                <select
                  value={filterTeam}
                  onChange={(e) => setFilterTeam(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-white text-sm"
                >
                  <option value="all">All Teams</option>
                  <option value="Advisory Team A">Advisory Team A</option>
                  <option value="Strategy Team B">Strategy Team B</option>
                </select>

                <select
                  value={filterConsultant}
                  onChange={(e) => setFilterConsultant(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-white text-sm"
                >
                  <option value="all">All Consultants</option>
                  {users.filter(u => u.role === 'Consultant').map(u => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>

                <select
                  value={filterDateRange}
                  onChange={(e) => setFilterDateRange(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-white text-sm"
                >
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="quarter">This Quarter</option>
                  <option value="year">This Year</option>
                </select>
              </div>

              {/* Bulk Actions */}
              {selectedCommissions.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center justify-between">
                  <div className="text-sm text-blue-900">
                    {selectedCommissions.length} commission{selectedCommissions.length > 1 ? 's' : ''} selected
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleBulkApprove}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm flex items-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Approve Selected</span>
                    </button>
                    <button
                      onClick={handleBulkMarkPaid}
                      className="px-4 py-2 bg-[#F4323D] text-white rounded-lg hover:bg-[#d62d37] transition-colors text-sm flex items-center gap-2"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Mark as Paid</span>
                    </button>
                    <button
                      onClick={() => setSelectedCommissions([])}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Data Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#F4F4F4]">
                  <tr>
                    <th className="px-4 py-3 text-left">
                      <input
                        type="checkbox"
                        checked={selectedCommissions.length === filteredCommissions.length && filteredCommissions.length > 0}
                        onChange={handleSelectAll}
                        className="rounded border-gray-300 text-[#F4323D] focus:ring-[#F4323D]"
                      />
                    </th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">ID</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Submitted</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Consultant</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Team</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Manager</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Client</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Service</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Contract</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Rate</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Commission</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredCommissions.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={selectedCommissions.includes(item.id)}
                          onChange={() => handleSelectCommission(item.id)}
                          className="rounded border-gray-300 text-[#F4323D] focus:ring-[#F4323D]"
                        />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-900">{item.id}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-600">{item.submittedDate}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="text-gray-900">{item.consultant}</div>
                        <div className="text-xs text-gray-500">{item.consultantId}</div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-700">{item.team}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-700">{item.manager}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-700">{item.client}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-600">{item.service}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-900">
                        S${item.contractValue.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-600">{item.commissionRate}%</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-900">
                        S${item.commissionAmount.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">{getStatusBadge(item.status)}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex gap-2">
                          {item.status === 'pending' && (
                            <button
                              onClick={() => handleAuthorize(item.id)}
                              className="text-green-600 hover:text-green-700"
                              title="Approve"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          )}
                          {item.status === 'approved' && (
                            <button
                              onClick={() => handleMarkPaid(item.id)}
                              className="text-blue-600 hover:text-blue-700"
                              title="Mark as Paid"
                            >
                              <CreditCard className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={() => handleReject(item.id)}
                            className="text-red-600 hover:text-red-700"
                            title="Reject"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => console.log('View details', item.id)}
                            className="text-gray-600 hover:text-gray-700"
                            title="More options"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary Footer */}
            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <div className="flex justify-between text-sm">
                <div className="text-gray-600">
                  Showing {filteredCommissions.length} of {commissions.length} commissions
                </div>
                <div className="text-gray-900">
                  Total: S${filteredCommissions.reduce((sum, c) => sum + c.commissionAmount, 0).toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        );

      case 'users':
        return (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl">User Management</h2>
                <button
                  onClick={() => {
                    setEditingUser(null);
                    setShowUserModal(true);
                  }}
                  className="px-4 py-2 bg-[#F4323D] text-white rounded-lg hover:bg-[#d62d37] transition-colors text-sm flex items-center gap-2"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Add User</span>
                </button>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] text-sm"
                />
              </div>
            </div>

            {/* Users Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#F4F4F4]">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">User ID</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Name</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Email</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Role</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Team</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Last Login</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Commission Total</th>
                    <th className="px-4 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 whitespace-nowrap text-gray-900">{user.id}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-900">{user.name}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-600">{user.email}</td>
                      <td className="px-4 py-3 whitespace-nowrap">{getRoleBadge(user.role)}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-700">{user.team}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          user.status === 'Active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-600">{user.lastLogin}</td>
                      <td className="px-4 py-3 whitespace-nowrap text-gray-900">
                        {user.commissionTotal ? `S$${user.commissionTotal.toLocaleString()}` : '—'}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingUser(user);
                              setShowUserModal(true);
                            }}
                            className="text-blue-600 hover:text-blue-700"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => console.log('Delete user', user.id)}
                            className="text-red-600 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'reports':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl mb-6">Financial Reports</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="border border-gray-200 rounded-lg p-6 hover:border-[#F4323D] transition-colors cursor-pointer">
                  <FileText className="w-10 h-10 text-[#F4323D] mb-3" />
                  <h3 className="mb-2">Monthly Commission Report</h3>
                  <p className="text-sm text-gray-600 mb-4">Detailed breakdown of all commissions this month</p>
                  <button className="text-[#F4323D] hover:text-[#d62d37] text-sm flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-[#F4323D] transition-colors cursor-pointer">
                  <FileText className="w-10 h-10 text-[#F4323D] mb-3" />
                  <h3 className="mb-2">Quarterly Summary</h3>
                  <p className="text-sm text-gray-600 mb-4">Quarter performance and trends</p>
                  <button className="text-[#F4323D] hover:text-[#d62d37] text-sm flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-[#F4323D] transition-colors cursor-pointer">
                  <FileText className="w-10 h-10 text-[#F4323D] mb-3" />
                  <h3 className="mb-2">Payment Reconciliation</h3>
                  <p className="text-sm text-gray-600 mb-4">Reconcile payments with bank records</p>
                  <button className="text-[#F4323D] hover:text-[#d62d37] text-sm flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    <span>Download Excel</span>
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-[#F4323D] transition-colors cursor-pointer">
                  <FileText className="w-10 h-10 text-[#F4323D] mb-3" />
                  <h3 className="mb-2">Consultant Performance</h3>
                  <p className="text-sm text-gray-600 mb-4">Individual consultant metrics</p>
                  <button className="text-[#F4323D] hover:text-[#d62d37] text-sm flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-[#F4323D] transition-colors cursor-pointer">
                  <FileText className="w-10 h-10 text-[#F4323D] mb-3" />
                  <h3 className="mb-2">Team Analytics</h3>
                  <p className="text-sm text-gray-600 mb-4">Team-level performance breakdown</p>
                  <button className="text-[#F4323D] hover:text-[#d62d37] text-sm flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </button>
                </div>

                <div className="border border-gray-200 rounded-lg p-6 hover:border-[#F4323D] transition-colors cursor-pointer">
                  <FileText className="w-10 h-10 text-[#F4323D] mb-3" />
                  <h3 className="mb-2">Tax Summary</h3>
                  <p className="text-sm text-gray-600 mb-4">Commission tax withholding report</p>
                  <button className="text-[#F4323D] hover:text-[#d62d37] text-sm flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    <span>Download Excel</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl mb-6">System Settings</h2>
            <div className="space-y-6">
              <div>
                <h3 className="mb-4">Commission Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block mb-2 text-sm text-gray-700">Default Commission Rate (%)</label>
                    <input
                      type="number"
                      defaultValue="10"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D]"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm text-gray-700">Payment Processing Day</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D]">
                      <option>1st of each month</option>
                      <option>15th of each month</option>
                      <option>Last day of month</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t">
                <h3 className="mb-4">Approval Workflow</h3>
                <div className="space-y-3">
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="rounded border-gray-300 text-[#F4323D] focus:ring-[#F4323D]" />
                    <span className="text-sm">Require manager approval before finance</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="rounded border-gray-300 text-[#F4323D] focus:ring-[#F4323D]" />
                    <span className="text-sm">Send email notifications on status changes</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="rounded border-gray-300 text-[#F4323D] focus:ring-[#F4323D]" />
                    <span className="text-sm">Auto-approve commissions under S$500</span>
                  </label>
                </div>
              </div>

              <div className="pt-6">
                <button className="px-6 py-3 bg-[#F4323D] text-white rounded-lg hover:bg-[#d62d37] transition-colors">
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F4] flex">
      {/* Left Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img src={logo} alt="One Suite Advisory" className="h-10 w-10" />
            <span className="text-lg text-gray-900">One Suite Advisory</span>
          </Link>
          <p className="text-xs text-gray-500 mt-1">Finance Portal</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button
            onClick={() => setActiveView('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeView === 'dashboard'
                ? 'bg-[#F4323D] text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setActiveView('commissions')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeView === 'commissions'
                ? 'bg-[#F4323D] text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <FileText className="w-5 h-5" />
            <span>All Commissions</span>
          </button>

          <button
            onClick={() => navigate('/user-management')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
          >
            <Users className="w-5 h-5" />
            <span>User Management</span>
          </button>

          <button
            onClick={() => setActiveView('reports')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeView === 'reports'
                ? 'bg-[#F4323D] text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            <span>Reports</span>
          </button>

          <button
            onClick={() => setActiveView('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeView === 'settings'
                ? 'bg-[#F4323D] text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl">
                {activeView === 'dashboard' && 'Finance Dashboard'}
                {activeView === 'commissions' && 'Commission Management'}
                {activeView === 'users' && 'User Management'}
                {activeView === 'reports' && 'Reports & Analytics'}
                {activeView === 'settings' && 'System Settings'}
              </h1>
              <p className="text-sm text-gray-600">Welcome back, Finance Team</p>
            </div>

            <div className="flex items-center gap-4">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
                >
                  <Bell className="w-6 h-6" />
                  {notifications.filter((n) => !n.read).length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-[#F4323D] rounded-full"></span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
                    <div className="p-4 border-b border-gray-200">
                      <h3 className="text-sm">
                        Notifications ({notifications.filter((n) => !n.read).length} new)
                      </h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 border-b border-gray-100 hover:bg-gray-50 ${
                            !notification.read ? 'bg-blue-50' : ''
                          }`}
                        >
                          <p className="text-sm text-gray-800 mb-1">{notification.message}</p>
                          <p className="text-xs text-gray-500">{notification.time}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 text-center border-t border-gray-200">
                      <button className="text-sm text-[#F4323D] hover:text-[#d62d37]">
                        View All Notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F4323D] rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm text-gray-900">Finance Admin</p>
                  <p className="text-xs text-gray-600">Administrator</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">{renderMainContent()}</main>
      </div>

      {/* Role Switcher for Prototype */}
      <RoleSwitcher />
    </div>
  );
}
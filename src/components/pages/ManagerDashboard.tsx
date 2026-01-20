import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner@2.0.3';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {
  Users,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  LayoutDashboard,
  User,
  LogOut,
  Bell,
  Search,
  ChevronDown,
  BarChart3,
  TrendingUp,
  FileText,
  Eye,
  Edit3,
  Upload,
  Filter,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Info,
} from 'lucide-react';
import logo from 'figma:asset/b7cb3e61816135762420d6768d19d3737c91e925.png';
import { RoleSwitcher } from '../RoleSwitcher';

type CommissionStatus = 'pending' | 'approved' | 'rejected' | 'paid';
type CommissionType = 'own' | 'overriding';

interface Commission {
  id: string;
  date: string;
  consultantName: string;
  consultantId: string;
  productType: string;
  grossRevenue: number;
  sfa: number;
  tiering: number;
  overriding: number;
  commissionAmount: number;
  status: CommissionStatus;
  type: CommissionType;
  team: string;
}

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  totalEarned: string;
  pendingCommissions: number;
  approvedThisMonth: string;
  avatar?: string;
}

export function ManagerDashboard() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<'dashboard' | 'review' | 'team' | 'reports' | 'profile'>('dashboard');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [teamFilter, setTeamFilter] = useState('all');
  const [consultantFilter, setConsultantFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'name-asc' | 'name-desc' | 'amount-desc'>('name-asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedCommission, setSelectedCommission] = useState<Commission | null>(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewAction, setReviewAction] = useState<'approve' | 'reject' | 'request_changes' | null>(null);

  // Chart data
  const teamPerformanceData = [
    { name: 'John Doe', commissions: 48500 },
    { name: 'Jane Smith', commissions: 42300 },
    { name: 'Mike Johnson', commissions: 51200 },
    { name: 'Sarah W.', commissions: 39800 },
    { name: 'Robert B.', commissions: 28400 },
  ];

  const monthlyTrendData = [
    { month: 'Jul', approved: 38200, pending: 5000 },
    { month: 'Aug', approved: 41500, pending: 4200 },
    { month: 'Sep', approved: 39800, pending: 6100 },
    { month: 'Oct', approved: 44200, pending: 3800 },
    { month: 'Nov', approved: 42100, pending: 4500 },
    { month: 'Dec', approved: 45200, pending: 7200 },
  ];

  const statusDistribution = [
    { name: 'Pending', value: 12, color: '#F59E0B' },
    { name: 'Approved', value: 45, color: '#10B981' },
    { name: 'Rejected', value: 3, color: '#EF4444' },
  ];

  // Mock data
  const stats = [
    {
      icon: Clock,
      label: 'Pending Review',
      value: '12',
      subtext: 'Requires your attention',
      color: 'bg-yellow-500',
    },
    {
      icon: CheckCircle,
      label: 'Approved This Month',
      value: 'S$45,200',
      subtext: '+8% from last month',
      color: 'bg-green-500',
    },
    {
      icon: Users,
      label: 'Active Team Members',
      value: '18',
      subtext: '3 high performers',
      color: 'bg-blue-500',
    },
    {
      icon: TrendingUp,
      label: 'Team Performance',
      value: '94%',
      subtext: 'Above target',
      color: 'bg-purple-500',
    },
  ];

  // Enhanced commission data with new structure
  const commissions: Commission[] = [
    // Manager's own commissions
    {
      id: 'COM-MGR-001',
      date: '03/01/2026',
      consultantName: 'David Lee (You)',
      consultantId: 'MGR-001',
      productType: 'E-Financing',
      grossRevenue: 50000,
      sfa: 10,
      tiering: 15,
      overriding: 3,
      commissionAmount: 900,
      status: 'pending',
      type: 'own',
      team: 'Enterprise Sales',
    },
    {
      id: 'COM-MGR-002',
      date: '28/12/2025',
      consultantName: 'David Lee (You)',
      consultantId: 'MGR-001',
      productType: 'Property Refi',
      grossRevenue: 80000,
      sfa: 8,
      tiering: 15,
      overriding: 3,
      commissionAmount: 1152,
      status: 'approved',
      type: 'own',
      team: 'Enterprise Sales',
    },
    // Overriding commissions from team consultants
    {
      id: 'COM-2026-001',
      date: '03/01/2026',
      consultantName: 'John Doe',
      consultantId: 'EMP-001',
      productType: 'Personal Loan',
      grossRevenue: 25000,
      sfa: 10,
      tiering: 12,
      overriding: 3,
      commissionAmount: 75, // Overriding portion only
      status: 'pending',
      type: 'overriding',
      team: 'Enterprise Sales',
    },
    {
      id: 'COM-2026-002',
      date: '02/01/2026',
      consultantName: 'Jane Smith',
      consultantId: 'EMP-002',
      productType: 'Trade',
      grossRevenue: 18000,
      sfa: 10,
      tiering: 10,
      overriding: 3,
      commissionAmount: 54,
      status: 'pending',
      type: 'overriding',
      team: 'Enterprise Sales',
    },
    {
      id: 'COM-2026-003',
      date: '02/01/2026',
      consultantName: 'Mike Johnson',
      consultantId: 'EMP-003',
      productType: 'Factoring',
      grossRevenue: 50000,
      sfa: 10,
      tiering: 14,
      overriding: 3,
      commissionAmount: 150,
      status: 'pending',
      type: 'overriding',
      team: 'Enterprise Sales',
    },
    {
      id: 'COM-2025-234',
      date: '28/12/2025',
      consultantName: 'Sarah Williams',
      consultantId: 'EMP-004',
      productType: 'WCL',
      grossRevenue: 32000,
      sfa: 10,
      tiering: 11,
      overriding: 3,
      commissionAmount: 96,
      status: 'approved',
      type: 'overriding',
      team: 'Enterprise Sales',
    },
    {
      id: 'COM-2025-233',
      date: '27/12/2025',
      consultantName: 'Robert Brown',
      consultantId: 'EMP-005',
      productType: 'Copier',
      grossRevenue: 15000,
      sfa: 10,
      tiering: 9,
      overriding: 3,
      commissionAmount: 45,
      status: 'approved',
      type: 'overriding',
      team: 'SME Division',
    },
    {
      id: 'COM-2025-232',
      date: '20/12/2025',
      consultantName: 'John Doe',
      consultantId: 'EMP-001',
      productType: 'BTL',
      grossRevenue: 21000,
      sfa: 10,
      tiering: 12,
      overriding: 3,
      commissionAmount: 63,
      status: 'paid',
      type: 'overriding',
      team: 'Enterprise Sales',
    },
    {
      id: 'COM-2025-231',
      date: '15/12/2025',
      consultantName: 'Emily Zhang',
      consultantId: 'EMP-006',
      productType: 'Cashout',
      grossRevenue: 28000,
      sfa: 10,
      tiering: 13,
      overriding: 3,
      commissionAmount: 84,
      status: 'paid',
      type: 'overriding',
      team: 'SME Division',
    },
  ];

  const teamMembers: TeamMember[] = [
    {
      id: 'EMP-001',
      name: 'John Doe',
      email: 'john.doe@onesuite.com.sg',
      role: 'Senior Consultant',
      totalEarned: 'S$48,500',
      pendingCommissions: 1,
      approvedThisMonth: 'S$5,200',
    },
    {
      id: 'EMP-002',
      name: 'Jane Smith',
      email: 'jane.smith@onesuite.com.sg',
      role: 'Consultant',
      totalEarned: 'S$42,300',
      pendingCommissions: 1,
      approvedThisMonth: 'S$4,800',
    },
    {
      id: 'EMP-003',
      name: 'Mike Johnson',
      email: 'mike.johnson@onesuite.com.sg',
      role: 'Senior Consultant',
      totalEarned: 'S$51,200',
      pendingCommissions: 1,
      approvedThisMonth: 'S$6,100',
    },
    {
      id: 'EMP-004',
      name: 'Sarah Williams',
      email: 'sarah.williams@onesuite.com.sg',
      role: 'Consultant',
      totalEarned: 'S$39,800',
      pendingCommissions: 0,
      approvedThisMonth: 'S$3,900',
    },
    {
      id: 'EMP-005',
      name: 'Robert Brown',
      email: 'robert.brown@onesuite.com.sg',
      role: 'Junior Consultant',
      totalEarned: 'S$28,400',
      pendingCommissions: 0,
      approvedThisMonth: 'S$2,800',
    },
    {
      id: 'EMP-006',
      name: 'Emily Zhang',
      email: 'emily.zhang@onesuite.com.sg',
      role: 'Consultant',
      totalEarned: 'S$35,200',
      pendingCommissions: 0,
      approvedThisMonth: 'S$3,500',
    },
  ];

  const notifications = [
    {
      id: 1,
      message: 'New commission submission from John Doe',
      time: '30 minutes ago',
      read: false,
    },
    {
      id: 2,
      message: 'Mike Johnson submitted commission for Trade',
      time: '2 hours ago',
      read: false,
    },
    {
      id: 3,
      message: 'Monthly team report is ready',
      time: '1 day ago',
      read: true,
    },
  ];

  // Get unique teams and consultants for filters
  const teams = Array.from(new Set(commissions.map(c => c.team)));
  const consultants = Array.from(new Set(commissions.map(c => c.consultantName)));

  // Filter and sort commissions
  const getFilteredCommissions = () => {
    let filtered = commissions.filter(commission => {
      const matchesStatus = selectedFilter === 'all' || commission.status === selectedFilter;
      const matchesTeam = teamFilter === 'all' || commission.team === teamFilter;
      const matchesConsultant = consultantFilter === 'all' || commission.consultantName === consultantFilter;
      const matchesSearch = 
        commission.consultantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        commission.productType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        commission.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesStatus && matchesTeam && matchesConsultant && matchesSearch;
    });

    // Sort
    if (sortBy === 'name-asc') {
      filtered.sort((a, b) => a.consultantName.localeCompare(b.consultantName));
    } else if (sortBy === 'name-desc') {
      filtered.sort((a, b) => b.consultantName.localeCompare(a.consultantName));
    } else if (sortBy === 'amount-desc') {
      filtered.sort((a, b) => b.commissionAmount - a.commissionAmount);
    }

    return filtered;
  };

  const filteredCommissions = getFilteredCommissions();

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
      case 'approved':
        return (
          <span className={`${baseClasses} bg-green-100 text-green-800`}>
            <CheckCircle className="w-3 h-3" />
            Approved
          </span>
        );
      case 'paid':
        return (
          <span className={`${baseClasses} bg-blue-100 text-blue-800`}>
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

  const handleLogout = () => {
    navigate('/login');
  };

  const toggleSort = () => {
    if (sortBy === 'name-asc') {
      setSortBy('name-desc');
    } else {
      setSortBy('name-asc');
    }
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

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <button
                  onClick={() => navigate('/manager-submit-commission')}
                  className="bg-[#F4323D] text-white px-6 py-4 rounded-lg hover:bg-[#d62d37] transition-colors flex items-center justify-center gap-2"
                >
                  <Upload className="w-5 h-5" />
                  <span>Submit Commission</span>
                </button>
                <button
                  onClick={() => setActiveView('review')}
                  className="bg-white border-2 border-gray-300 text-gray-700 px-6 py-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>Review Commissions</span>
                </button>
                <button
                  onClick={() => setActiveView('team')}
                  className="bg-white border-2 border-gray-300 text-gray-700 px-6 py-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Users className="w-5 h-5" />
                  <span>Manage Team</span>
                </button>
                <button
                  onClick={() => setActiveView('reports')}
                  className="bg-white border-2 border-gray-300 text-gray-700 px-6 py-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <BarChart3 className="w-5 h-5" />
                  <span>View Reports</span>
                </button>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Team Performance Chart */}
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
                      formatter={(value: any) => [`S$${value.toLocaleString()}`, 'Commissions']}
                    />
                    <Bar dataKey="commissions" fill="#F4323D" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Status Distribution */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl mb-6">Commission Status Distribution</h2>
                <div className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={statusDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {statusDistribution.map((entry, index) => (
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
              </div>
            </div>

            {/* Commission Table */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl">Commission Overview</h2>
                  <div className="text-sm text-gray-600">
                    Showing {filteredCommissions.length} of {commissions.length} commissions
                  </div>
                </div>

                {/* Info Banner */}
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4 flex items-start gap-3">
                  <Info className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-purple-900">
                    <p className="mb-1"><strong>Manager Commission View:</strong></p>
                    <p className="text-purple-700">You see your own commissions (with tiering + overriding) and overriding commissions from consultants below you. <strong>Overriding commissions are auto-generated based on hierarchy (Phase 2)</strong>.</p>
                  </div>
                </div>
                
                {/* Filters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D]"
                    />
                  </div>

                  <div className="relative">
                    <Filter className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={selectedFilter}
                      onChange={(e) => setSelectedFilter(e.target.value)}
                      className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-white appearance-none"
                    >
                      <option value="all">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="paid">Paid</option>
                      <option value="rejected">Rejected</option>
                    </select>
                    <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  <div className="relative">
                    <Users className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={teamFilter}
                      onChange={(e) => setTeamFilter(e.target.value)}
                      className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-white appearance-none"
                    >
                      <option value="all">All Teams</option>
                      {teams.map(team => (
                        <option key={team} value={team}>{team}</option>
                      ))}
                    </select>
                    <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  <div className="relative">
                    <User className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={consultantFilter}
                      onChange={(e) => setConsultantFilter(e.target.value)}
                      className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-white appearance-none"
                    >
                      <option value="all">All Consultants</option>
                      {consultants.map(consultant => (
                        <option key={consultant} value={consultant}>{consultant}</option>
                      ))}
                    </select>
                    <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  <button
                    onClick={toggleSort}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 text-sm"
                  >
                    {sortBy === 'name-asc' ? (
                      <>
                        <ArrowUp className="w-4 h-4" />
                        <span>A–Z</span>
                      </>
                    ) : (
                      <>
                        <ArrowDown className="w-4 h-4" />
                        <span>Z–A</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F4F4F4]">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Consultant Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Product Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Gross Revenue
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        SFA %
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Tiering %
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Overriding %
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Commission
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredCommissions.slice(0, 10).map((commission) => (
                      <tr key={commission.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {commission.date}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <div>
                              <div className="text-sm text-gray-900">{commission.consultantName}</div>
                              <div className="text-xs text-gray-500">{commission.id}</div>
                            </div>
                            {commission.type === 'overriding' && (
                              <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                                Override
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {commission.productType}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          S$ {commission.grossRevenue.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {commission.sfa}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {commission.tiering}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-purple-600">
                            {commission.overriding}%
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          S$ {commission.commissionAmount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(commission.status)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filteredCommissions.length === 0 && (
                <div className="text-center py-12">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No commissions found matching your filters</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'team':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl mb-6">Team Management</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((member) => (
                <div key={member.id} className="border border-gray-200 rounded-lg p-4 hover:border-[#F4323D] transition-colors">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-[#F4323D] rounded-full flex items-center justify-center text-white">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1">{member.name}</h3>
                      <p className="text-sm text-gray-600">{member.role}</p>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Earned:</span>
                      <span className="font-medium">{member.totalEarned}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pending:</span>
                      <span className="font-medium">{member.pendingCommissions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">This Month:</span>
                      <span className="font-medium">{member.approvedThisMonth}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'reports':
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-2xl mb-6">Monthly Trend</h2>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={monthlyTrendData}>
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
                    formatter={(value: any) => [`S$${value.toLocaleString()}`, '']}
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
                    dataKey="pending" 
                    stroke="#F59E0B" 
                    strokeWidth={3}
                    name="Pending"
                    dot={{ fill: '#F59E0B', r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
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
                onClick={() => setActiveView('team')}
                className={`transition-colors flex items-center gap-2 ${
                  activeView === 'team' ? 'text-[#F4323D]' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Users className="w-5 h-5" />
                <span>Team</span>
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
                  DL
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-sm text-gray-900">David Lee</p>
                  <p className="text-xs text-gray-600">Manager</p>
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

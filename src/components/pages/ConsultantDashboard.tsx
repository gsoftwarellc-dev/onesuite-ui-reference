import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  DollarSign,
  CheckCircle,
  Clock,
  FileText,
  LogOut,
  Bell,
  Upload,
  Download,
  History,
  Search,
  Filter,
  Calendar,
  ChevronDown,
  User,
  Phone,
  Briefcase,
  XCircle,
  TrendingUp,
  TrendingDown,
  Menu,
  X,
} from 'lucide-react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { toast } from 'sonner@2.0.3';
import logo from 'figma:asset/b7cb3e61816135762420d6768d19d3737c91e925.png';
import { RoleSwitcher } from '../RoleSwitcher';
import { MobileBottomNav } from '../MobileBottomNav';
import { LoadingSkeleton } from '../LoadingSkeleton';

export function ConsultantDashboard() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<'dashboard' | 'submit' | 'history' | 'payslips' | 'profile'>('dashboard');
  const [filterDate, setFilterDate] = useState('all');
  const [filterProductType, setFilterProductType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [activeView]);

  // Chart data for visualizations
  const monthlyData = [
    { month: 'Jul', amount: 3200 },
    { month: 'Aug', amount: 3800 },
    { month: 'Sep', amount: 3200 },
    { month: 'Oct', amount: 4500 },
    { month: 'Nov', amount: 3800 },
    { month: 'Dec', amount: 4200 },
  ];

  const statusData = [
    { name: 'Paid', value: 4, color: '#3B82F6' },
    { name: 'Approved', value: 1, color: '#10B981' },
    { name: 'Pending', value: 1, color: '#F59E0B' },
  ];

  // Updated stats with trend indicators
  const stats = [
    {
      icon: DollarSign,
      label: 'Total Earned',
      value: 'S$22,700',
      subtext: 'Year to Date',
      color: 'bg-blue-500',
      trend: { value: 12.5, isPositive: true },
    },
    {
      icon: Clock,
      label: 'Pending',
      value: 'S$2,500',
      subtext: '1 commission awaiting review',
      color: 'bg-yellow-500',
      trend: { value: 8.2, isPositive: false },
    },
    {
      icon: CheckCircle,
      label: 'Approved',
      value: 'S$1,800',
      subtext: 'Ready for payment',
      color: 'bg-green-500',
      trend: { value: 5.3, isPositive: true },
    },
    {
      icon: DollarSign,
      label: 'Paid',
      value: 'S$18,400',
      subtext: 'Last payment: 28/12/2025',
      color: 'bg-purple-500',
      trend: { value: 15.7, isPositive: true },
    },
  ];

  // Commission history with DD/MM/YYYY dates
  const commissionHistory = [
    {
      id: 'COM-2026-001',
      date: '03/01/2026',
      client: 'ABC Corporation',
      productType: 'Financial Advisory',
      amount: 'S$2,500',
      status: 'pending' as const,
    },
    {
      id: 'COM-2026-002',
      date: '02/01/2026',
      client: 'XYZ Enterprises',
      productType: 'Tax Consultation',
      amount: 'S$1,800',
      status: 'approved' as const,
    },
    {
      id: 'COM-2025-234',
      date: '28/12/2025',
      client: 'Global Solutions Ltd',
      productType: 'Business Strategy',
      amount: 'S$3,200',
      status: 'paid' as const,
    },
    {
      id: 'COM-2025-233',
      date: '27/12/2025',
      client: 'Tech Innovations',
      productType: 'Financial Advisory',
      amount: 'S$1,500',
      status: 'paid' as const,
    },
    {
      id: 'COM-2025-232',
      date: '20/12/2025',
      client: 'Finance Partners',
      productType: 'Audit Services',
      amount: 'S$2,100',
      status: 'paid' as const,
    },
    {
      id: 'COM-2025-231',
      date: '15/12/2025',
      client: 'Retail Group Inc',
      productType: 'Tax Consultation',
      amount: 'S$1,900',
      status: 'paid' as const,
    },
    {
      id: 'COM-2025-230',
      date: '10/12/2025',
      client: 'Manufacturing Co',
      productType: 'Business Strategy',
      amount: 'S$2,800',
      status: 'paid' as const,
    },
    {
      id: 'COM-2025-229',
      date: '05/12/2025',
      client: 'Healthcare Group',
      productType: 'Financial Advisory',
      amount: 'S$2,200',
      status: 'paid' as const,
    },
    {
      id: 'COM-2025-228',
      date: '01/12/2025',
      client: 'Property Development',
      productType: 'Tax Consultation',
      amount: 'S$2,100',
      status: 'paid' as const,
    },
  ];

  const notifications = [
    {
      id: 1,
      message: 'Commission COM-2026-002 has been approved',
      time: '2 hours ago',
      read: false,
    },
    {
      id: 2,
      message: 'Payslip for December 2025 is now available',
      time: '1 day ago',
      read: false,
    },
    {
      id: 3,
      message: 'Commission COM-2025-234 payment processed',
      time: '3 days ago',
      read: true,
    },
  ];

  const payslips = [
    { month: 'December 2025', amount: 'S$4,200', status: 'Available' },
    { month: 'November 2025', amount: 'S$3,800', status: 'Available' },
    { month: 'October 2025', amount: 'S$4,500', status: 'Available' },
    { month: 'September 2025', amount: 'S$3,200', status: 'Available' },
  ];

  // Profile info (shown on profile page)
  const profileInfo = {
    name: 'Emily Zhang',
    email: 'emily.zhang@onesuite.com.sg',
    contactNumber: '+65 9123 4567',
    dateOfJoin: '15/03/2023',
    currentRank: 'Senior Consultant',
    team: 'Enterprise Sales',
    manager: 'David Lee',
  };

  const getStatusBadge = (status: string) => {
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

  // Get unique product types for filter
  const productTypes = Array.from(new Set(commissionHistory.map(c => c.productType)));

  // Filter commissions based on date and product type
  const filteredCommissions = commissionHistory.filter(commission => {
    const matchesSearch = commission.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         commission.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProductType = filterProductType === 'all' || commission.productType === filterProductType;
    
    let matchesDate = true;
    if (filterDate !== 'all') {
      const [day, month, year] = commission.date.split('/').map(Number);
      const commissionDate = new Date(year, month - 1, day);
      const now = new Date();
      
      if (filterDate === 'current') {
        matchesDate = commissionDate.getMonth() === now.getMonth() && 
                     commissionDate.getFullYear() === now.getFullYear();
      } else if (filterDate === 'quarter') {
        const quarterStart = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
        matchesDate = commissionDate >= quarterStart;
      } else if (filterDate === 'year') {
        matchesDate = commissionDate.getFullYear() === now.getFullYear();
      }
    }
    
    return matchesSearch && matchesProductType && matchesDate;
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
                    <div className="flex items-center gap-2">
                      {stat.trend.isPositive ? (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      )}
                      <span className="text-sm text-gray-500">{stat.trend.value}%</span>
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => {
                    toast.success('Navigating to commission submission');
                    navigate('/submit-commission');
                  }}
                  className="bg-gradient-to-r from-[#F4323D] to-[#ff5a65] text-white px-6 py-4 rounded-lg hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                >
                  <Upload className="w-5 h-5" />
                  <span>Submit New Commission</span>
                </button>
                <button
                  onClick={() => setActiveView('payslips')}
                  className="bg-white border-2 border-gray-300 text-gray-700 px-6 py-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Payslip</span>
                </button>
                <button
                  onClick={() => setActiveView('history')}
                  className="bg-white border-2 border-gray-300 text-gray-700 px-6 py-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <History className="w-5 h-5" />
                  <span>View History</span>
                </button>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Commission Trend Chart */}
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl">Commission Trend (Last 6 Months)</h2>
                  <TrendingUp className="w-5 h-5 text-[#F4323D]" />
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="month" 
                      stroke="#666"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis 
                      stroke="#666"
                      style={{ fontSize: '12px' }}
                      tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#fff', 
                        border: '1px solid #e0e0e0',
                        borderRadius: '8px',
                        padding: '8px 12px'
                      }}
                      formatter={(value: any) => [`S$${value.toLocaleString()}`, 'Commission']}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="amount" 
                      stroke="#F4323D" 
                      strokeWidth={3}
                      dot={{ fill: '#F4323D', r: 5 }}
                      activeDot={{ r: 7 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Commission Status Distribution */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl mb-6">Commission Status Distribution</h2>
                <div className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={statusData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {statusData.map((entry, index) => (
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
                  {statusData.map((item) => (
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

            {/* Commission History Table */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl">My Commission History</h2>
                  <button
                    onClick={() => setActiveView('history')}
                    className="text-[#F4323D] hover:text-[#d62d37] text-sm"
                  >
                    View All →
                  </button>
                </div>
                
                {/* Filters */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search by client or ID..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D]"
                    />
                  </div>
                  <div className="relative">
                    <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={filterDate}
                      onChange={(e) => setFilterDate(e.target.value)}
                      className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-white appearance-none"
                    >
                      <option value="all">All Time</option>
                      <option value="current">This Month</option>
                      <option value="quarter">This Quarter</option>
                      <option value="year">This Year</option>
                    </select>
                    <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <div className="relative">
                    <Filter className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={filterProductType}
                      onChange={(e) => setFilterProductType(e.target.value)}
                      className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-white appearance-none"
                    >
                      <option value="all">All Product Types</option>
                      {productTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <div className="text-sm text-gray-600 flex items-center">
                    Showing {filteredCommissions.length} of {commissionHistory.length} commissions
                  </div>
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
                        Client
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Product Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredCommissions.slice(0, 5).map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.date}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{item.client}</div>
                          <div className="text-xs text-gray-500">{item.id}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {item.productType}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.amount}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <button 
                            onClick={() => toast.info('Commission details view coming soon')}
                            className="text-[#F4323D] hover:text-[#d62d37]"
                          >
                            View
                          </button>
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

      case 'history':
        return (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl mb-4">Complete Commission History</h2>
              
              {/* Filters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="relative">
                  <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by client or ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D]"
                  />
                </div>
                <div className="relative">
                  <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-white appearance-none"
                  >
                    <option value="all">All Time</option>
                    <option value="current">This Month</option>
                    <option value="quarter">This Quarter</option>
                    <option value="year">This Year</option>
                  </select>
                  <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
                <div className="relative">
                  <Filter className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    value={filterProductType}
                    onChange={(e) => setFilterProductType(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-white appearance-none"
                  >
                    <option value="all">All Product Types</option>
                    {productTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
                <button 
                  onClick={() => toast.success('Exporting commission data to CSV')}
                  className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Full Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#F4F4F4]">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                      Client
                    </th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                      Product Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs text-gray-600 uppercase tracking-wider">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredCommissions.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{item.client}</div>
                        <div className="text-xs text-gray-500">{item.id}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {item.productType}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.amount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(item.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <button 
                          onClick={() => toast.info('Commission details view coming soon')}
                          className="text-[#F4323D] hover:text-[#d62d37]"
                        >
                          View
                        </button>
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
        );

      case 'payslips':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl mb-6">Payslips</h2>
            <div className="space-y-4">
              {payslips.map((payslip, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:border-[#F4323D] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#F4323D] bg-opacity-10 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-[#F4323D]" />
                    </div>
                    <div>
                      <h3 className="mb-1">{payslip.month}</h3>
                      <p className="text-sm text-gray-600">{payslip.amount}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                      {payslip.status}
                    </span>
                    <button
                      onClick={() => navigate('/payslip')}
                      className="bg-[#F4323D] text-white px-4 py-2 rounded-lg hover:bg-[#d62d37] transition-colors flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>View & Download</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl mb-6">Profile Information</h2>
            
            {/* Profile Card */}
            <div className="max-w-2xl">
              <div className="flex items-start gap-6 mb-8">
                <div className="w-24 h-24 bg-[#F4323D] rounded-full flex items-center justify-center text-white text-3xl">
                  EZ
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl mb-2">{profileInfo.name}</h3>
                  <p className="text-gray-600 mb-1">{profileInfo.email}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full">
                      {profileInfo.currentRank}
                    </span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-600">{profileInfo.team}</span>
                  </div>
                </div>
              </div>

              {/* Profile Details */}
              <div className="space-y-4">
                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Phone className="w-5 h-5 text-gray-400" />
                    <span className="text-sm text-gray-600">Contact Number</span>
                  </div>
                  <p className="text-lg ml-8">{profileInfo.contactNumber}</p>
                </div>

                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar className="w-5 h-5 text-gray-400" />
                    <span className="text-sm text-gray-600">Date of Join</span>
                  </div>
                  <p className="text-lg ml-8">{profileInfo.dateOfJoin}</p>
                </div>

                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Briefcase className="w-5 h-5 text-gray-400" />
                    <span className="text-sm text-gray-600">Current Rank</span>
                  </div>
                  <p className="text-lg ml-8">{profileInfo.currentRank}</p>
                </div>

                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <User className="w-5 h-5 text-gray-400" />
                    <span className="text-sm text-gray-600">Reporting Manager</span>
                  </div>
                  <p className="text-lg ml-8">{profileInfo.manager}</p>
                </div>

                <div className="pb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <LayoutDashboard className="w-5 h-5 text-gray-400" />
                    <span className="text-sm text-gray-600">Team</span>
                  </div>
                  <p className="text-lg ml-8">{profileInfo.team}</p>
                </div>
              </div>

              {/* Edit Profile Button */}
              <div className="mt-8">
                <button
                  onClick={() => toast.info('Profile editing will be available in Phase 2')}
                  className="bg-[#F4323D] text-white px-6 py-3 rounded-lg hover:bg-[#d62d37] transition-colors"
                >
                  Edit Profile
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
    <div className="min-h-screen bg-[#F4F4F4]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/login" className="flex items-center gap-3">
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
                onClick={() => setActiveView('history')}
                className={`transition-colors flex items-center gap-2 ${
                  activeView === 'history' ? 'text-[#F4323D]' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <History className="w-5 h-5" />
                <span>History</span>
              </button>
              <button
                onClick={() => setActiveView('payslips')}
                className={`transition-colors flex items-center gap-2 ${
                  activeView === 'payslips' ? 'text-[#F4323D]' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <FileText className="w-5 h-5" />
                <span>Payslips</span>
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
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[#F4323D] rounded-full"></span>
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
                  EZ
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-sm text-gray-900">Emily Zhang</p>
                  <p className="text-xs text-gray-600">Senior Consultant</p>
                </div>
              </button>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <LogOut className="w-6 h-6" />
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-gray-900"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 py-4">
              <nav className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    setActiveView('dashboard');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-4 py-3 rounded-lg transition-colors flex items-center gap-2 ${
                    activeView === 'dashboard' ? 'bg-[#F4323D] text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <LayoutDashboard className="w-5 h-5" />
                  <span>Dashboard</span>
                </button>
                <button
                  onClick={() => {
                    setActiveView('history');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-4 py-3 rounded-lg transition-colors flex items-center gap-2 ${
                    activeView === 'history' ? 'bg-[#F4323D] text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <History className="w-5 h-5" />
                  <span>History</span>
                </button>
                <button
                  onClick={() => {
                    setActiveView('payslips');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`px-4 py-3 rounded-lg transition-colors flex items-center gap-2 ${
                    activeView === 'payslips' ? 'bg-[#F4323D] text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <FileText className="w-5 h-5" />
                  <span>Payslips</span>
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20 md:mb-0">
        {isLoading ? <LoadingSkeleton /> : renderMainContent()}
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="consultant" />
    </div>
  );
}
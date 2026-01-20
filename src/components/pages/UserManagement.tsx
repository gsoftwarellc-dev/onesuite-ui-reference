import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner@2.0.3';
import {
  Users,
  User,
  LayoutDashboard,
  FileText,
  LogOut,
  Bell,
  Search,
  Filter,
  ChevronDown,
  Download,
  Upload,
  Edit2,
  Trash2,
  UserMinus,
  Save,
  X,
  AlertCircle,
  ChevronRight,
  Building2,
  TrendingUp,
  UserPlus,
  Check,
  Clock,
} from 'lucide-react';
import logo from 'figma:asset/b7cb3e61816135762420d6768d19d3737c91e925.png';
import { RoleSwitcher } from '../RoleSwitcher';

type UserRole = 'Consultant' | 'Manager' | 'Director' | 'Finance';
type UserStatus = 'Active' | 'Terminated';
type PendingStatus = 'Pending' | 'Approved' | 'Rejected';

interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  team: string;
  managerId: string | null;
  managerName: string | null;
  tiering: number;
  overriding: number | null;
  status: UserStatus;
  terminationDate?: string;
  level: number; // For hierarchy indentation
}

interface PendingUser {
  id: string;
  fullName: string;
  email: string;
  contactNumber: string;
  department: string;
  position: string;
  submittedDate: string;
  status: PendingStatus;
}

export function UserManagement() {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTeam, setFilterTeam] = useState('all');
  const [filterRole, setFilterRole] = useState('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showTerminateModal, setShowTerminateModal] = useState(false);
  const [editingUser, setEditingUser] = useState<SystemUser | null>(null);
  const [terminatingUser, setTerminatingUser] = useState<SystemUser | null>(null);
  const [showImportModal, setShowImportModal] = useState(false);

  // Mock users data with hierarchy
  const [users, setUsers] = useState<SystemUser[]>([
    // Directors (Level 0)
    {
      id: 'D001',
      name: 'Sarah Chen',
      email: 'sarah.chen@onesuite.com.sg',
      role: 'Director',
      team: 'Enterprise Sales',
      managerId: null,
      managerName: null,
      tiering: 10,
      overriding: 5,
      status: 'Active',
      level: 0,
    },
    {
      id: 'D002',
      name: 'Michael Tan',
      email: 'michael.tan@onesuite.com.sg',
      role: 'Director',
      team: 'Corporate Solutions',
      managerId: null,
      managerName: null,
      tiering: 10,
      overriding: 5,
      status: 'Active',
      level: 0,
    },
    // Finance (Level 0 - separate hierarchy)
    {
      id: 'F001',
      name: 'Jennifer Lim',
      email: 'jennifer.lim@onesuite.com.sg',
      role: 'Finance',
      team: 'Finance & Admin',
      managerId: null,
      managerName: null,
      tiering: 0,
      overriding: null,
      status: 'Active',
      level: 0,
    },
    // Managers (Level 1)
    {
      id: 'M001',
      name: 'David Lee',
      email: 'david.lee@onesuite.com.sg',
      role: 'Manager',
      team: 'Enterprise Sales',
      managerId: 'D001',
      managerName: 'Sarah Chen',
      tiering: 15,
      overriding: 3,
      status: 'Active',
      level: 1,
    },
    {
      id: 'M002',
      name: 'Amanda Wong',
      email: 'amanda.wong@onesuite.com.sg',
      role: 'Manager',
      team: 'Enterprise Sales',
      managerId: 'D001',
      managerName: 'Sarah Chen',
      tiering: 15,
      overriding: 3,
      status: 'Active',
      level: 1,
    },
    {
      id: 'M003',
      name: 'Robert Kumar',
      email: 'robert.kumar@onesuite.com.sg',
      role: 'Manager',
      team: 'Corporate Solutions',
      managerId: 'D002',
      managerName: 'Michael Tan',
      tiering: 15,
      overriding: 3,
      status: 'Active',
      level: 1,
    },
    // Consultants (Level 2)
    {
      id: 'C001',
      name: 'Emily Zhang',
      email: 'emily.zhang@onesuite.com.sg',
      role: 'Consultant',
      team: 'Enterprise Sales',
      managerId: 'M001',
      managerName: 'David Lee',
      tiering: 25,
      overriding: null,
      status: 'Active',
      level: 2,
    },
    {
      id: 'C002',
      name: 'Marcus Loh',
      email: 'marcus.loh@onesuite.com.sg',
      role: 'Consultant',
      team: 'Enterprise Sales',
      managerId: 'M001',
      managerName: 'David Lee',
      tiering: 25,
      overriding: null,
      status: 'Active',
      level: 2,
    },
    {
      id: 'C003',
      name: 'Priya Sharma',
      email: 'priya.sharma@onesuite.com.sg',
      role: 'Consultant',
      team: 'Enterprise Sales',
      managerId: 'M002',
      managerName: 'Amanda Wong',
      tiering: 25,
      overriding: null,
      status: 'Active',
      level: 2,
    },
    {
      id: 'C004',
      name: 'James Ng',
      email: 'james.ng@onesuite.com.sg',
      role: 'Consultant',
      team: 'Corporate Solutions',
      managerId: 'M003',
      managerName: 'Robert Kumar',
      tiering: 25,
      overriding: null,
      status: 'Active',
      level: 2,
    },
    {
      id: 'C005',
      name: 'Rachel Tan',
      email: 'rachel.tan@onesuite.com.sg',
      role: 'Consultant',
      team: 'Corporate Solutions',
      managerId: 'M003',
      managerName: 'Robert Kumar',
      tiering: 25,
      overriding: null,
      status: 'Terminated',
      terminationDate: '15/11/2025',
      level: 2,
    },
  ]);

  const [editFormData, setEditFormData] = useState({
    managerId: '',
    tiering: 0,
    overriding: 0,
  });

  const [terminationDate, setTerminationDate] = useState('');

  // Pending Users (from signup)
  const [pendingUsers, setPendingUsers] = useState<PendingUser[]>([
    {
      id: 'P001',
      fullName: 'Alex Thompson',
      email: 'alex.thompson@example.com',
      contactNumber: '+65 9876 5432',
      department: 'Sales',
      position: 'Consultant',
      submittedDate: '07/01/2026',
      status: 'Pending',
    },
    {
      id: 'P002',
      fullName: 'Maria Garcia',
      email: 'maria.garcia@example.com',
      contactNumber: '+65 8765 4321',
      department: 'Marketing',
      position: 'Senior Consultant',
      submittedDate: '06/01/2026',
      status: 'Pending',
    },
    {
      id: 'P003',
      fullName: 'John Smith',
      email: 'john.smith@example.com',
      contactNumber: '+65 9123 8765',
      department: 'Operations',
      position: 'Manager',
      submittedDate: '05/01/2026',
      status: 'Pending',
    },
  ]);

  const handleApprovePendingUser = (pendingUser: PendingUser) => {
    setPendingUsers(pendingUsers.filter(u => u.id !== pendingUser.id));
    toast.success(`${pendingUser.fullName}'s account has been approved and activated`);
    // In real implementation, this would create a new active user
  };

  const handleRejectPendingUser = (pendingUser: PendingUser) => {
    setPendingUsers(pendingUsers.map(u => 
      u.id === pendingUser.id ? { ...u, status: 'Rejected' } : u
    ));
    toast.error(`${pendingUser.fullName}'s registration has been rejected`);
  };

  // Get unique teams
  const teams = Array.from(new Set(users.map(u => u.team)));

  // Filter and sort users
  const filteredUsers = users
    .filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           user.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTeam = filterTeam === 'all' || user.team === filterTeam;
      const matchesRole = filterRole === 'all' || user.role === filterRole;
      return matchesSearch && matchesTeam && matchesRole;
    })
    .sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });

  const handleEdit = (user: SystemUser) => {
    setEditingUser(user);
    setEditFormData({
      managerId: user.managerId || '',
      tiering: user.tiering,
      overriding: user.overriding || 0,
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    if (!editingUser) return;

    const manager = users.find(u => u.id === editFormData.managerId);
    
    setUsers(users.map(user => 
      user.id === editingUser.id
        ? {
            ...user,
            managerId: editFormData.managerId || null,
            managerName: manager?.name || null,
            tiering: editFormData.tiering,
            overriding: editFormData.overriding || null,
          }
        : user
    ));

    toast.success(`Updated ${editingUser.name}'s details`);
    setShowEditModal(false);
    setEditingUser(null);
  };

  const handleTerminate = (user: SystemUser) => {
    setTerminatingUser(user);
    // Auto-fill today's date
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;
    setTerminationDate(formattedDate);
    setShowTerminateModal(true);
  };

  const handleConfirmTermination = () => {
    if (!terminatingUser) return;

    setUsers(users.map(user =>
      user.id === terminatingUser.id
        ? {
            ...user,
            status: 'Terminated',
            terminationDate: terminationDate,
          }
        : user
    ));

    toast.success(`${terminatingUser.name}'s account has been terminated`);
    setShowTerminateModal(false);
    setTerminatingUser(null);
    setTerminationDate('');
  };

  const handleReactivate = (user: SystemUser) => {
    setUsers(users.map(u =>
      u.id === user.id
        ? {
            ...u,
            status: 'Active',
            terminationDate: undefined,
          }
        : u
    ));
    toast.success(`${user.name}'s account has been reactivated`);
  };

  const handleExportCSV = () => {
    toast.success('User data exported to CSV');
  };

  const handleImportCSV = () => {
    setShowImportModal(true);
  };

  const stats = [
    {
      label: 'Total Users',
      value: users.filter(u => u.status === 'Active').length.toString(),
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      label: 'Consultants',
      value: users.filter(u => u.role === 'Consultant' && u.status === 'Active').length.toString(),
      icon: User,
      color: 'bg-green-500',
    },
    {
      label: 'Managers',
      value: users.filter(u => u.role === 'Manager' && u.status === 'Active').length.toString(),
      icon: Building2,
      color: 'bg-purple-500',
    },
    {
      label: 'Teams',
      value: teams.length.toString(),
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  // Get potential managers for the edit dropdown (Directors and Managers only)
  const potentialManagers = users.filter(u => 
    (u.role === 'Director' || u.role === 'Manager') && 
    u.status === 'Active' &&
    u.id !== editingUser?.id
  );

  return (
    <div className="min-h-screen bg-[#F4F4F4]">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img src={logo} alt="One Suite Advisory" className="h-12 w-auto" />
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => navigate('/finance-dashboard')}
                className="text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2"
              >
                <LayoutDashboard className="w-5 h-5" />
                <span>Dashboard</span>
              </button>
              <button
                className="text-gray-900 flex items-center gap-2"
              >
                <Users className="w-5 h-5" />
                <span>User Management</span>
              </button>
              <button
                onClick={() => navigate('/finance-dashboard')}
                className="text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2"
              >
                <FileText className="w-5 h-5" />
                <span>Payments</span>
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
              </div>

              {/* Profile */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F4323D] rounded-full flex items-center justify-center text-white">
                  JL
                </div>
                <div className="hidden lg:block">
                  <p className="text-sm text-gray-900">Jennifer Lim</p>
                  <p className="text-xs text-gray-600">Finance Admin</p>
                </div>
              </div>

              {/* Logout */}
              <button
                onClick={() => navigate('/login')}
                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <LogOut className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl mb-2">User Management</h1>
              <p className="text-gray-600">Manage user hierarchy, roles, and commission tiers</p>
            </div>
            <button
              onClick={() => navigate('/finance-dashboard')}
              className="bg-gradient-to-r from-[#F4323D] to-[#ff5a65] text-white px-6 py-3 rounded-lg hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2 font-medium"
            >
              <X className="w-5 h-5" />
              <span>Close</span>
            </button>
          </div>

          {/* Info Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-900">
              <p className="mb-1">
                <strong>Hierarchy Controls Automation:</strong> User hierarchy determines approval workflows and commission visibility.
              </p>
              <p className="text-blue-700">
                • Consultants report to Managers • Managers report to Directors • Commission approvals flow up the hierarchy (Phase 2)
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-2xl mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Filters and Actions */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
              />
            </div>

            {/* Filter by Team */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={filterTeam}
                onChange={(e) => setFilterTeam(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Teams</option>
                {teams.map(team => (
                  <option key={team} value={team}>{team}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>

            {/* Filter by Role */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Roles</option>
                <option value="Director">Director</option>
                <option value="Manager">Manager</option>
                <option value="Consultant">Consultant</option>
                <option value="Finance">Finance</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>

            {/* Sort */}
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="flex items-center justify-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              <span className="text-sm">Name: {sortOrder === 'asc' ? 'A–Z' : 'Z–A'}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleImportCSV}
              className="flex items-center gap-2 px-4 py-2 bg-[#F4323D] text-white rounded-md hover:bg-[#d62d37] transition-colors"
            >
              <Upload className="w-4 h-4" />
              <span>Import CSV</span>
            </button>
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={() => toast.info('Add New User feature coming in Phase 2')}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add New User</span>
            </button>
          </div>
        </div>

        {/* User Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F4F4F4]">
                <tr>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Name & Role
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Team
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Reports To
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Tiering (%)
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Overriding (%)
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr 
                    key={user.id} 
                    className={`hover:bg-gray-50 transition-colors ${user.status === 'Terminated' ? 'bg-gray-50 opacity-60' : ''}`}
                  >
                    {/* Name & Role with Hierarchy Indentation */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2" style={{ paddingLeft: `${user.level * 24}px` }}>
                        {user.level > 0 && (
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        )}
                        <div>
                          <div className="text-sm text-gray-900 flex items-center gap-2">
                            {user.name}
                            {user.level === 0 && user.role !== 'Finance' && (
                              <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded">
                                Top Level
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`text-xs px-2 py-0.5 rounded ${
                              user.role === 'Director' ? 'bg-purple-100 text-purple-700' :
                              user.role === 'Manager' ? 'bg-blue-100 text-blue-700' :
                              user.role === 'Consultant' ? 'bg-green-100 text-green-700' :
                              'bg-orange-100 text-orange-700'
                            }`}>
                              {user.role}
                            </span>
                            <span className="text-xs text-gray-500">{user.email}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Team */}
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{user.team}</div>
                    </td>

                    {/* Reports To */}
                    <td className="px-6 py-4">
                      {user.managerName ? (
                        <div className="text-sm">
                          <div className="text-gray-900">{user.managerName}</div>
                          <div className="text-xs text-gray-500">ID: {user.managerId}</div>
                        </div>
                      ) : (
                        <span className="text-sm text-gray-400">—</span>
                      )}
                    </td>

                    {/* Tiering % */}
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{user.tiering}%</div>
                    </td>

                    {/* Overriding % */}
                    <td className="px-6 py-4">
                      {user.overriding !== null ? (
                        <div className="text-sm text-gray-900">{user.overriding}%</div>
                      ) : (
                        <span className="text-sm text-gray-400">—</span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <div>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                          user.status === 'Active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {user.status}
                        </span>
                        {user.terminationDate && (
                          <div className="text-xs text-gray-500 mt-1">
                            Terminated: {user.terminationDate}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {user.status === 'Active' ? (
                          <>
                            <button
                              onClick={() => handleEdit(user)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                              title="Edit User"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleTerminate(user)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                              title="Terminate User"
                            >
                              <UserMinus className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => handleReactivate(user)}
                            className="text-xs px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                          >
                            Reactivate
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No users found matching your criteria</p>
            </div>
          )}
        </div>

        {/* Pending Users Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden mt-6">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl mb-1">Pending User Registrations</h2>
                <p className="text-sm text-gray-600">Review and approve new user signups</p>
              </div>
              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                {pendingUsers.filter(u => u.status === 'Pending').length} Pending
              </span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F4F4F4]">
                <tr>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Name & Role
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Team
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Contact Number
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Submitted Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {pendingUsers.map((pendingUser) => (
                  <tr key={pendingUser.id}>
                    {/* Name & Role */}
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 flex items-center gap-2">
                        {pendingUser.fullName}
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs rounded">
                          Pending
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          pendingUser.position === 'Consultant' ? 'bg-green-100 text-green-700' :
                          pendingUser.position === 'Senior Consultant' ? 'bg-green-100 text-green-700' :
                          pendingUser.position === 'Manager' ? 'bg-blue-100 text-blue-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {pendingUser.position}
                        </span>
                        <span className="text-xs text-gray-500">{pendingUser.email}</span>
                      </div>
                    </td>

                    {/* Team */}
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{pendingUser.department}</div>
                    </td>

                    {/* Contact Number */}
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{pendingUser.contactNumber}</div>
                    </td>

                    {/* Submitted Date */}
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{pendingUser.submittedDate}</div>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <div>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs ${
                          pendingUser.status === 'Pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {pendingUser.status}
                        </span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {pendingUser.status === 'Pending' ? (
                          <>
                            <button
                              onClick={() => handleApprovePendingUser(pendingUser)}
                              className="p-2 text-green-600 hover:bg-green-50 rounded transition-colors"
                              title="Approve User"
                            >
                              <Check className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleRejectPendingUser(pendingUser)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                              title="Reject User"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        ) : (
                          <span className="text-xs text-gray-500">Rejected</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pendingUsers.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No pending users found</p>
            </div>
          )}
        </div>
      </main>

      {/* Edit User Modal */}
      {showEditModal && editingUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl">Edit User Details</h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-2 hover:bg-gray-100 rounded transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-1">Editing:</p>
              <p className="text-lg">{editingUser.name}</p>
              <p className="text-sm text-gray-600">{editingUser.role} • {editingUser.team}</p>
            </div>

            <div className="space-y-4">
              {/* Manager Selection */}
              {editingUser.role !== 'Director' && editingUser.role !== 'Finance' && (
                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Reports To (Manager/Director)
                  </label>
                  <select
                    value={editFormData.managerId}
                    onChange={(e) => setEditFormData({ ...editFormData, managerId: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                  >
                    <option value="">No Manager (Top Level)</option>
                    {potentialManagers.map(manager => (
                      <option key={manager.id} value={manager.id}>
                        {manager.name} ({manager.role} - {manager.team})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Tiering % */}
              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  Tiering (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="0.5"
                  value={editFormData.tiering}
                  onChange={(e) => setEditFormData({ ...editFormData, tiering: parseFloat(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">Commission percentage earned on own deals</p>
              </div>

              {/* Overriding % */}
              {(editingUser.role === 'Manager' || editingUser.role === 'Director') && (
                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    Overriding (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    value={editFormData.overriding}
                    onChange={(e) => setEditFormData({ ...editFormData, overriding: parseFloat(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">Commission percentage earned on team members' deals</p>
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSaveEdit}
                className="flex-1 bg-[#F4323D] text-white px-6 py-3 rounded-md hover:bg-[#d62d37] transition-colors flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </button>
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 bg-white border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Terminate User Modal */}
      {showTerminateModal && terminatingUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl text-red-600">Terminate User</h2>
              <button
                onClick={() => setShowTerminateModal(false)}
                className="p-2 hover:bg-gray-100 rounded transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-red-900 mb-2">
                    <strong>Warning:</strong> This will deactivate the user's account and prevent login access.
                  </p>
                  <p className="text-sm text-red-800">
                    Historical data and commission records will be preserved.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-1">Terminating:</p>
              <p className="text-lg">{terminatingUser.name}</p>
              <p className="text-sm text-gray-600">{terminatingUser.role} • {terminatingUser.team}</p>
            </div>

            <div className="mb-6">
              <label className="block text-sm mb-2 text-gray-700">
                Termination Date (DD/MM/YYYY)
              </label>
              <input
                type="text"
                value={terminationDate}
                onChange={(e) => setTerminationDate(e.target.value)}
                placeholder="DD/MM/YYYY"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">Auto-filled with today's date</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleConfirmTermination}
                className="flex-1 bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                <UserMinus className="w-4 h-4" />
                <span>Confirm Termination</span>
              </button>
              <button
                onClick={() => setShowTerminateModal(false)}
                className="flex-1 bg-white border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Import CSV Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl">Import Users from CSV</h2>
              <button
                onClick={() => setShowImportModal(false)}
                className="p-2 hover:bg-gray-100 rounded transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-900 mb-2">
                <strong>CSV Format Required:</strong>
              </p>
              <div className="text-xs text-blue-800 font-mono bg-white p-2 rounded">
                Name, Email, Role, Team, ManagerID, Tiering, Overriding
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm mb-2 text-gray-700">
                Upload CSV File
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#F4323D] transition-colors cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-sm text-gray-600 mb-2">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">CSV file (max 10MB)</p>
                <input type="file" accept=".csv" className="hidden" />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  toast.success('CSV import functionality will be available in Phase 2');
                  setShowImportModal(false);
                }}
                className="flex-1 bg-[#F4323D] text-white px-6 py-3 rounded-md hover:bg-[#d62d37] transition-colors"
              >
                Import Users
              </button>
              <button
                onClick={() => setShowImportModal(false)}
                className="flex-1 bg-white border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
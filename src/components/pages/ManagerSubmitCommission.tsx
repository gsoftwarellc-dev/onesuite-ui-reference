import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner@2.0.3';
import {
  Upload,
  Calendar,
  User,
  DollarSign,
  FileText,
  CheckCircle,
  X,
  Bell,
  LogOut,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Calculator,
  Phone,
  Percent,
  TrendingUp,
  Info,
} from 'lucide-react';
import logo from 'figma:asset/b7cb3e61816135762420d6768d19d3737c91e925.png';
import { RoleSwitcher } from '../RoleSwitcher';

interface CommissionEntry {
  id: string;
  isExpanded: boolean;
  
  // Client Information
  clientName: string;
  productType: string;
  paymentDate: string;
  grossRevenue: string;
  sfa: string;
  tiering: string;
  overriding: string; // Manager-specific field
  gstPaid: 'yes' | 'no';
  
  // Referral Section
  referralPercentage: string;
  referralName: string;
  referralContact: string;
  
  // Additional Claims
  probationIncentive: string;
  otherClaimsRemarks: string;
  otherClaimsAmount: string;
}

const productTypes = [
  'E-Financing',
  'Personal Loan',
  'Moneylender',
  'Server Loan',
  'Copier',
  'Micro Loan',
  'WCL',
  'BTL',
  'Trade',
  'Factoring',
  'Cashout',
  'Property Refi',
  'Private Lending',
];

export function ManagerSubmitCommission() {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedCount, setSubmittedCount] = useState(0);
  
  const [entries, setEntries] = useState<CommissionEntry[]>([
    {
      id: '1',
      isExpanded: true,
      clientName: '',
      productType: '',
      paymentDate: '',
      grossRevenue: '',
      sfa: '',
      tiering: '',
      overriding: '',
      gstPaid: 'no',
      referralPercentage: '',
      referralName: '',
      referralContact: '',
      probationIncentive: '',
      otherClaimsRemarks: '',
      otherClaimsAmount: '',
    },
  ]);

  const addEntry = () => {
    const newEntry: CommissionEntry = {
      id: Date.now().toString(),
      isExpanded: true,
      clientName: '',
      productType: '',
      paymentDate: '',
      grossRevenue: '',
      sfa: '',
      tiering: '',
      overriding: '',
      gstPaid: 'no',
      referralPercentage: '',
      referralName: '',
      referralContact: '',
      probationIncentive: '',
      otherClaimsRemarks: '',
      otherClaimsAmount: '',
    };
    
    // Collapse all other entries
    const updatedEntries = entries.map(entry => ({ ...entry, isExpanded: false }));
    setEntries([...updatedEntries, newEntry]);
    toast.success('New entry added');
  };

  const removeEntry = (id: string) => {
    if (entries.length === 1) {
      toast.error('You must have at least one entry');
      return;
    }
    setEntries(entries.filter(entry => entry.id !== id));
    toast.success('Entry removed');
  };

  const toggleExpand = (id: string) => {
    setEntries(entries.map(entry => 
      entry.id === id ? { ...entry, isExpanded: !entry.isExpanded } : entry
    ));
  };

  const updateEntry = (id: string, field: keyof CommissionEntry, value: any) => {
    setEntries(entries.map(entry =>
      entry.id === id ? { ...entry, [field]: value } : entry
    ));
  };

  // Calculate auto-fields for an entry (Manager formula)
  const calculateFields = (entry: CommissionEntry) => {
    const grossRevenue = parseFloat(entry.grossRevenue) || 0;
    const sfa = parseFloat(entry.sfa) || 0;
    const tiering = parseFloat(entry.tiering) || 0;
    const overriding = parseFloat(entry.overriding) || 0;
    const referralPercentage = parseFloat(entry.referralPercentage) || 0;
    const probationIncentive = parseFloat(entry.probationIncentive) || 0;
    const otherClaimsAmount = parseFloat(entry.otherClaimsAmount) || 0;

    // Manager Commission Calculation:
    // Commission Base = Gross Revenue × SFA% × (Tiering% + Overriding%)
    const combinedRate = tiering + overriding;
    const commissionBase = grossRevenue * (sfa / 100) * (combinedRate / 100);
    
    // Calculate referral fee
    const referralFee = commissionBase * (referralPercentage / 100);
    
    // Calculate commission payable (after referral deduction)
    const commissionPayable = commissionBase - referralFee;
    
    // Fixed handphone allowance
    const handphoneAllowance = 50;
    
    // Total claims
    const totalClaims = handphoneAllowance + probationIncentive + otherClaimsAmount;
    
    // Total income payable
    const totalIncomePayable = commissionPayable + totalClaims;

    return {
      tieringComponent: (grossRevenue * (sfa / 100) * (tiering / 100)).toFixed(2),
      overridingComponent: (grossRevenue * (sfa / 100) * (overriding / 100)).toFixed(2),
      commissionBase: commissionBase.toFixed(2),
      referralFee: referralFee.toFixed(2),
      commissionPayable: commissionPayable.toFixed(2),
      handphoneAllowance: handphoneAllowance.toFixed(2),
      totalClaims: totalClaims.toFixed(2),
      totalIncomePayable: totalIncomePayable.toFixed(2),
    };
  };

  const handleSubmit = () => {
    // Validate all entries
    let hasErrors = false;
    
    entries.forEach((entry, index) => {
      if (!entry.clientName.trim()) {
        toast.error(`Entry ${index + 1}: Client Name is required`);
        hasErrors = true;
      }
      if (!entry.productType) {
        toast.error(`Entry ${index + 1}: Product Type is required`);
        hasErrors = true;
      }
      if (!entry.paymentDate) {
        toast.error(`Entry ${index + 1}: Payment Date is required`);
        hasErrors = true;
      }
      if (!entry.grossRevenue || parseFloat(entry.grossRevenue) <= 0) {
        toast.error(`Entry ${index + 1}: Gross Revenue is required`);
        hasErrors = true;
      }
      if (!entry.sfa || parseFloat(entry.sfa) <= 0) {
        toast.error(`Entry ${index + 1}: SFA (%) is required`);
        hasErrors = true;
      }
      if (!entry.tiering || parseFloat(entry.tiering) <= 0) {
        toast.error(`Entry ${index + 1}: Tiering (%) is required`);
        hasErrors = true;
      }
    });

    if (hasErrors) {
      return;
    }

    // Submit successfully
    setSubmittedCount(entries.length);
    setIsSubmitted(true);
    toast.success(`${entries.length} commission ${entries.length === 1 ? 'entry' : 'entries'} submitted successfully`);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[#F4F4F4] flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          
          <h1 className="text-3xl mb-4">Submission Successful!</h1>
          
          <p className="text-lg text-gray-600 mb-6">
            Your {submittedCount} commission {submittedCount === 1 ? 'entry has' : 'entries have'} been submitted for review.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <h3 className="text-lg mb-3 text-blue-900">What happens next?</h3>
            <div className="space-y-2 text-left text-sm text-blue-800">
              <p>✓ Your commission {submittedCount === 1 ? 'entry' : 'entries'} will be reviewed by Finance/Admin</p>
              <p>✓ You'll receive a notification once approved</p>
              <p>✓ Approved commissions will be processed in the next payment cycle</p>
              <p>✓ You can track the status in your Commission History</p>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <button
              onClick={() => {
                setIsSubmitted(false);
                setEntries([{
                  id: Date.now().toString(),
                  isExpanded: true,
                  clientName: '',
                  productType: '',
                  paymentDate: '',
                  grossRevenue: '',
                  sfa: '',
                  tiering: '',
                  overriding: '',
                  gstPaid: 'no',
                  referralPercentage: '',
                  referralName: '',
                  referralContact: '',
                  probationIncentive: '',
                  otherClaimsRemarks: '',
                  otherClaimsAmount: '',
                }]);
              }}
              className="bg-[#F4323D] text-white px-8 py-3 rounded-lg hover:bg-[#d62d37] transition-colors"
            >
              Submit Another Entry
            </button>
            <button
              onClick={() => navigate('/manager-dashboard')}
              className="bg-white border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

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

            {/* Title */}
            <div className="hidden md:block">
              <h1 className="text-xl">Submit Commission (Manager)</h1>
            </div>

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
                  DL
                </div>
                <div className="hidden lg:block">
                  <p className="text-sm text-gray-900">David Lee</p>
                  <p className="text-xs text-gray-600">Manager</p>
                </div>
              </div>

              {/* Close */}
              <button
                onClick={() => navigate('/manager-dashboard')}
                className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl mb-2">Submit New Commission</h1>
          <p className="text-gray-600">Managers can submit personal commissions with tiering and overriding rates</p>
        </div>

        {/* Manager Info Banner */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <TrendingUp className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-purple-900">
            <p className="mb-1"><strong>Managers can submit personal commissions</strong></p>
            <p className="text-purple-700">As a manager, your commission includes both <strong>Tiering %</strong> (your personal rate) and <strong>Overriding %</strong> (management bonus). The system automatically calculates your total commission rate.</p>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900">
            <p className="mb-1"><strong>Multiple Entries Allowed:</strong> You can add multiple commission entries in one submission.</p>
            <p className="text-blue-700">Click "+ Add Entry" to submit multiple commissions at once. All entries will be reviewed by Finance/Admin.</p>
          </div>
        </div>

        {/* Entries */}
        <div className="space-y-4 mb-6">
          {entries.map((entry, index) => {
            const calculated = calculateFields(entry);
            
            return (
              <div key={entry.id} className="bg-white rounded-lg shadow">
                {/* Entry Header */}
                <div 
                  className="p-4 border-b border-gray-200 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleExpand(entry.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#F4323D] bg-opacity-10 rounded-lg flex items-center justify-center text-[#F4323D]">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-lg">Entry {index + 1}</h3>
                      {entry.clientName && (
                        <p className="text-sm text-gray-600">{entry.clientName} • {entry.productType || 'No product type'}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {entries.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeEntry(entry.id);
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                        title="Remove Entry"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                    <button className="p-2">
                      {entry.isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-gray-600" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Entry Content */}
                {entry.isExpanded && (
                  <div className="p-6 space-y-6">
                    {/* Client Information Section */}
                    <div>
                      <h4 className="text-lg mb-4 flex items-center gap-2">
                        <User className="w-5 h-5 text-[#F4323D]" />
                        Client Information
                      </h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Client Name */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Client Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={entry.clientName}
                            onChange={(e) => updateEntry(entry.id, 'clientName', e.target.value)}
                            placeholder="Enter client name"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                          />
                        </div>

                        {/* Product Type */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Product Type <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <select
                              value={entry.productType}
                              onChange={(e) => updateEntry(entry.id, 'productType', e.target.value)}
                              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent appearance-none bg-white"
                            >
                              <option value="">Select product type</option>
                              {productTypes.map(type => (
                                <option key={type} value={type}>{type}</option>
                              ))}
                            </select>
                            <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>

                        {/* Date of Client's Payment */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Date of Client's Payment (DD/MM/YYYY) <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={entry.paymentDate}
                              onChange={(e) => updateEntry(entry.id, 'paymentDate', e.target.value)}
                              placeholder="DD/MM/YYYY"
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                            />
                          </div>
                        </div>

                        {/* Gross Revenue */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Gross Revenue (S$) <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <DollarSign className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="number"
                              step="0.01"
                              value={entry.grossRevenue}
                              onChange={(e) => updateEntry(entry.id, 'grossRevenue', e.target.value)}
                              placeholder="0.00"
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                            />
                          </div>
                        </div>

                        {/* SFA (%) */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            SFA (%) <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Percent className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="number"
                              step="0.01"
                              value={entry.sfa}
                              onChange={(e) => updateEntry(entry.id, 'sfa', e.target.value)}
                              placeholder="0.00"
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                            />
                          </div>
                        </div>

                        {/* Tiering (%) */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Tiering (%) <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Percent className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="number"
                              step="0.01"
                              value={entry.tiering}
                              onChange={(e) => updateEntry(entry.id, 'tiering', e.target.value)}
                              placeholder="0.00"
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Your personal commission rate</p>
                        </div>

                        {/* Overriding (%) - MANAGER SPECIFIC */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Overriding (%)
                          </label>
                          <div className="relative">
                            <TrendingUp className="w-5 h-5 text-purple-600 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="number"
                              step="0.01"
                              value={entry.overriding}
                              onChange={(e) => updateEntry(entry.id, 'overriding', e.target.value)}
                              placeholder="0.00"
                              className="w-full pl-10 pr-4 py-2 border border-purple-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-purple-50"
                            />
                          </div>
                          <p className="text-xs text-purple-600 mt-1">Management bonus rate (optional)</p>
                        </div>

                        {/* GST Paid by Client */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            GST Paid by Client <span className="text-red-500">*</span>
                          </label>
                          <div className="flex gap-4 pt-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                name={`gst-${entry.id}`}
                                value="yes"
                                checked={entry.gstPaid === 'yes'}
                                onChange={(e) => updateEntry(entry.id, 'gstPaid', 'yes')}
                                className="w-4 h-4 text-[#F4323D] focus:ring-[#F4323D]"
                              />
                              <span className="text-sm text-gray-700">Yes</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                name={`gst-${entry.id}`}
                                value="no"
                                checked={entry.gstPaid === 'no'}
                                onChange={(e) => updateEntry(entry.id, 'gstPaid', 'no')}
                                className="w-4 h-4 text-[#F4323D] focus:ring-[#F4323D]"
                              />
                              <span className="text-sm text-gray-700">No</span>
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Commission Calculation Breakdown */}
                      {(entry.tiering || entry.overriding) && (
                        <div className="mt-4 bg-purple-50 border border-purple-200 rounded-lg p-4">
                          <div className="flex items-start gap-2 mb-3">
                            <Info className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <h5 className="text-sm text-purple-900 mb-2">Manager Commission Breakdown:</h5>
                              <div className="space-y-2 text-sm text-purple-800">
                                <div className="flex justify-between">
                                  <span>Tiering Component ({entry.tiering || 0}%):</span>
                                  <span className="font-medium">S$ {calculated.tieringComponent}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Overriding Component ({entry.overriding || 0}%):</span>
                                  <span className="font-medium">S$ {calculated.overridingComponent}</span>
                                </div>
                                <div className="border-t border-purple-300 pt-2 flex justify-between">
                                  <span className="font-semibold">Total Commission Base ({(parseFloat(entry.tiering || '0') + parseFloat(entry.overriding || '0')).toFixed(2)}%):</span>
                                  <span className="font-semibold text-purple-900">S$ {calculated.commissionBase}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Referral Section */}
                    <div className="border-t border-gray-200 pt-6">
                      <h4 className="text-lg mb-4 flex items-center gap-2">
                        <User className="w-5 h-5 text-[#F4323D]" />
                        Referral Information
                      </h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Referral (%) */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Referral (%)
                          </label>
                          <div className="relative">
                            <Percent className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="number"
                              step="0.01"
                              value={entry.referralPercentage}
                              onChange={(e) => updateEntry(entry.id, 'referralPercentage', e.target.value)}
                              placeholder="0.00 (If blank → 0%)"
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Leave blank for 0%</p>
                        </div>

                        {/* Referral Name */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Referral Name
                          </label>
                          <input
                            type="text"
                            value={entry.referralName}
                            onChange={(e) => updateEntry(entry.id, 'referralName', e.target.value)}
                            placeholder="Enter referral name (If blank → Nil)"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                          />
                          <p className="text-xs text-gray-500 mt-1">Leave blank for "Nil"</p>
                        </div>

                        {/* Referral Contact Number */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Referral Contact Number
                          </label>
                          <div className="relative">
                            <Phone className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={entry.referralContact}
                              onChange={(e) => updateEntry(entry.id, 'referralContact', e.target.value)}
                              placeholder="Enter contact (If blank → Nil)"
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-1">Leave blank for "Nil"</p>
                        </div>
                      </div>

                      {/* Auto-calculated: Referral Fee & Commission Payable */}
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Calculator className="w-4 h-4 text-gray-500" />
                            <label className="text-sm text-gray-600">Referral Fee (Auto-calculated)</label>
                          </div>
                          <p className="text-xl">S$ {calculated.referralFee}</p>
                        </div>

                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                          <div className="flex items-center gap-2 mb-2">
                            <Calculator className="w-4 h-4 text-blue-600" />
                            <label className="text-sm text-blue-700">Commission Payable (Auto-calculated)</label>
                          </div>
                          <p className="text-xl text-blue-900">S$ {calculated.commissionPayable}</p>
                          <p className="text-xs text-blue-700 mt-1">After referral deduction</p>
                        </div>
                      </div>
                    </div>

                    {/* Additional Claims Section */}
                    <div className="border-t border-gray-200 pt-6">
                      <h4 className="text-lg mb-4 flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-[#F4323D]" />
                        Additional Claims
                      </h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {/* Handphone Allowance - Fixed */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Handphone Allowance
                          </label>
                          <div className="bg-gray-100 px-4 py-2 border border-gray-300 rounded-md text-gray-600">
                            S$ 50.00 (Fixed)
                          </div>
                        </div>

                        {/* Probation Incentive - Editable */}
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Probation Incentive (S$)
                          </label>
                          <div className="relative">
                            <DollarSign className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="number"
                              step="0.01"
                              value={entry.probationIncentive}
                              onChange={(e) => updateEntry(entry.id, 'probationIncentive', e.target.value)}
                              placeholder="0.00"
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Other Claims */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Other Claims - Remarks
                          </label>
                          <textarea
                            value={entry.otherClaimsRemarks}
                            onChange={(e) => updateEntry(entry.id, 'otherClaimsRemarks', e.target.value)}
                            placeholder="Enter remarks for other claims"
                            rows={3}
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent resize-none"
                          />
                        </div>

                        <div>
                          <label className="block text-sm mb-2 text-gray-700">
                            Other Claims - Amount (S$)
                          </label>
                          <div className="relative">
                            <DollarSign className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="number"
                              step="0.01"
                              value={entry.otherClaimsAmount}
                              onChange={(e) => updateEntry(entry.id, 'otherClaimsAmount', e.target.value)}
                              placeholder="0.00"
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Total Income Payable */}
                      <div className="mt-6 bg-green-50 p-6 rounded-lg border-2 border-green-300">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <Calculator className="w-5 h-5 text-green-600" />
                              <label className="text-lg text-green-800">Total Income Payable</label>
                            </div>
                            <p className="text-sm text-green-700">Commission + Claims (Handphone + Probation + Other)</p>
                          </div>
                          <div className="text-right">
                            <p className="text-3xl text-green-900">S$ {calculated.totalIncomePayable}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Add Entry Button */}
        <div className="mb-6">
          <button
            onClick={addEntry}
            className="w-full bg-white border-2 border-dashed border-gray-300 text-gray-700 px-6 py-4 rounded-lg hover:border-[#F4323D] hover:text-[#F4323D] transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            <span>Add Entry</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handleSubmit}
            className="flex-1 bg-[#F4323D] text-white px-6 py-4 rounded-lg hover:bg-[#d62d37] transition-colors flex items-center justify-center gap-2 text-lg"
          >
            <Upload className="w-5 h-5" />
            <span>Submit {entries.length} {entries.length === 1 ? 'Entry' : 'Entries'}</span>
          </button>
          <button
            onClick={() => navigate('/manager-dashboard')}
            className="px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </main>
    </div>
  );
}

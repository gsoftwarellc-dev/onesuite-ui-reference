import { Link } from 'react-router-dom';
import { 
  Upload,
  Eye,
  Clock,
  CheckCircle,
  Download,
  Users,
  Edit3,
  BarChart3,
  Database,
  DollarSign,
  FileText,
  TrendingUp,
  ArrowRight,
  User,
  UserCheck,
  Shield
} from 'lucide-react';

export function Features() {
  const consultantFeatures = [
    {
      icon: Upload,
      title: 'Submit Commission',
      description: 'Easily submit commission claims with all supporting documentation in a few clicks.',
      details: [
        'Simple form interface',
        'Attach supporting documents',
        'Pre-filled client information',
        'Instant submission confirmation',
      ],
    },
    {
      icon: Eye,
      title: 'Track Status',
      description: 'Real-time visibility into your commission status at every stage of approval.',
      details: [
        'View Pending submissions',
        'See Approved commissions',
        'Track Paid amounts',
        'Receive instant notifications',
      ],
    },
    {
      icon: Clock,
      title: 'View History',
      description: 'Access complete historical records of all your commission submissions and payments.',
      details: [
        'Filter by date range',
        'Search by client or project',
        'View payment timelines',
        'Export historical data',
      ],
    },
    {
      icon: Download,
      title: 'Download Payslips',
      description: 'Instantly download and print your payslips for record-keeping and tax purposes.',
      details: [
        'PDF format payslips',
        'Detailed breakdown',
        'YTD summaries',
        'Tax information included',
      ],
    },
  ];

  const managerFeatures = [
    {
      icon: Users,
      title: 'Team Overview',
      description: 'Comprehensive dashboard showing all team member commissions and their current status.',
      details: [
        'Team performance metrics',
        'Individual consultant views',
        'Pending approval alerts',
        'Commission trends',
      ],
    },
    {
      icon: Edit3,
      title: 'Review & Edit Commissions',
      description: 'Review submitted commissions, make necessary edits, and approve or reject with comments.',
      details: [
        'Quick review interface',
        'Edit commission amounts',
        'Add manager notes',
        'Approve or reject with reasons',
      ],
    },
    {
      icon: TrendingUp,
      title: 'Performance Visibility',
      description: 'Track team performance with detailed analytics and reporting tools.',
      details: [
        'Team performance dashboards',
        'Individual consultant metrics',
        'Commission trends analysis',
        'Goal tracking',
      ],
    },
  ];

  const financeFeatures = [
    {
      icon: Database,
      title: 'Master Commission Database',
      description: 'Centralized repository for all commission data across the entire organization.',
      details: [
        'Company-wide commission view',
        'Advanced filtering options',
        'Bulk data operations',
        'Historical data access',
      ],
    },
    {
      icon: DollarSign,
      title: 'Approvals & Payouts',
      description: 'Final approval authority and payout management for all processed commissions.',
      details: [
        'Final approval workflow',
        'Batch payment processing',
        'Payment status tracking',
        'Integration with payroll systems',
      ],
    },
    {
      icon: FileText,
      title: 'Reports & Exports',
      description: 'Generate comprehensive reports and export data for accounting and compliance.',
      details: [
        'Custom report builder',
        'Multiple export formats',
        'Scheduled report delivery',
        'Compliance reporting',
      ],
    },
  ];

  const allFeaturesSummary = [
    {
      icon: CheckCircle,
      title: 'Automated Workflows',
      description: 'Streamlined processes that reduce manual work and human error.',
    },
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'Bank-level security with full audit trails and compliance tracking.',
    },
    {
      icon: BarChart3,
      title: 'Real-Time Analytics',
      description: 'Instant insights and reporting at your fingertips.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl mb-6">Platform Features</h1>
            <p className="text-lg text-gray-300">
              Powerful tools designed for every role in your organization. From consultants to finance teams, everyone has what they need to succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Categories Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-[#F4F4F4] rounded-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F4323D] rounded-full mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-2">Consultant Features</h3>
              <p className="text-gray-600 text-sm">Submit, track, and manage your commissions effortlessly</p>
            </div>
            <div className="text-center p-6 bg-[#F4F4F4] rounded-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F4323D] rounded-full mb-4">
                <UserCheck className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-2">Manager Features</h3>
              <p className="text-gray-600 text-sm">Oversee team performance and approve commissions</p>
            </div>
            <div className="text-center p-6 bg-[#F4F4F4] rounded-lg">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F4323D] rounded-full mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="mb-2">Finance & Admin Features</h3>
              <p className="text-gray-600 text-sm">Complete control over payouts and reporting</p>
            </div>
          </div>
        </div>
      </section>

      {/* Consultant Features */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-[#F4323D] text-white px-4 py-2 rounded-full mb-4">
              <User className="w-5 h-5" />
              <span>For Consultants</span>
            </div>
            <h2 className="text-3xl md:text-4xl mb-4">Consultant Features</h2>
            <p className="text-gray-600 max-w-3xl">
              Everything consultants need to submit commissions, track their status, and access payment information.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {consultantFeatures.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#F4323D] rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
                <ul className="space-y-2 ml-16">
                  {feature.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-[#F4323D] flex-shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manager Features */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-[#F4323D] text-white px-4 py-2 rounded-full mb-4">
              <UserCheck className="w-5 h-5" />
              <span>For Managers</span>
            </div>
            <h2 className="text-3xl md:text-4xl mb-4">Manager Features</h2>
            <p className="text-gray-600 max-w-3xl">
              Powerful tools for managers to oversee team commissions, review submissions, and track performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {managerFeatures.map((feature) => (
              <div
                key={feature.title}
                className="bg-[#F4F4F4] rounded-lg p-8 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-[#F4323D] rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-[#F4323D] flex-shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Finance & Admin Features */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-[#F4323D] text-white px-4 py-2 rounded-full mb-4">
              <Shield className="w-5 h-5" />
              <span>For Finance & Admin</span>
            </div>
            <h2 className="text-3xl md:text-4xl mb-4">Finance & Admin Features</h2>
            <p className="text-gray-600 max-w-3xl">
              Complete administrative control with comprehensive reporting, approval management, and payout processing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {financeFeatures.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-[#F4323D] rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-[#F4323D] flex-shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Benefits */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Built for Everyone</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              No matter your role, our platform provides the tools you need to work efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {allFeaturesSummary.map((feature) => (
              <div
                key={feature.title}
                className="text-center p-6"
              >
                <feature.icon className="w-12 h-12 text-[#F4323D] mx-auto mb-4" />
                <h3 className="mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-8 md:p-12 text-white text-center">
            <h3 className="text-2xl md:text-3xl mb-4">Ready to Experience These Features?</h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              See how our platform can transform your commission and payroll management process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/login"
                className="bg-[#F4323D] text-white px-8 py-3 rounded-md hover:bg-[#d62d37] transition-colors inline-flex items-center justify-center gap-2"
              >
                Login to Dashboard
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="bg-white text-gray-900 px-8 py-3 rounded-md hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
              >
                Request a Demo
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[#F4323D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Have Questions About Our Features?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Our team is here to help you understand how each feature can benefit your organization.
          </p>
          <Link
            to="/contact"
            className="bg-white text-[#F4323D] px-8 py-3 rounded-md hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
          >
            Contact Us
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

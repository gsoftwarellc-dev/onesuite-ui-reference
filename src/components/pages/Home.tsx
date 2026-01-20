import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, FileText, UserCheck, FileSpreadsheet, Lock, Upload, ClipboardCheck, DollarSign, FileCheck } from 'lucide-react';

export function Home() {
  const benefits = [
    {
      icon: DollarSign,
      title: 'Commission Tracking',
      description: 'Track and manage all commission data in real-time with complete transparency and accuracy.',
    },
    {
      icon: ClipboardCheck,
      title: 'Approval Workflow',
      description: 'Streamlined multi-level approval process ensuring proper authorization at every step.',
    },
    {
      icon: FileSpreadsheet,
      title: 'Automated Payslips',
      description: 'Generate and distribute payslips automatically, saving time and reducing errors.',
    },
    {
      icon: Lock,
      title: 'Secure Role-Based Access',
      description: 'Enterprise-grade security with customizable access controls for different user roles.',
    },
  ];

  const howItWorksSteps = [
    {
      icon: Upload,
      number: '01',
      title: 'Submit Commission',
      description: 'Employees submit commission claims through an intuitive interface with supporting documentation.',
    },
    {
      icon: UserCheck,
      number: '02',
      title: 'Manager Review',
      description: 'Direct managers review and verify submitted commissions for accuracy and compliance.',
    },
    {
      icon: ClipboardCheck,
      number: '03',
      title: 'Finance Approval',
      description: 'Finance team conducts final approval and prepares for payment processing.',
    },
    {
      icon: FileCheck,
      number: '04',
      title: 'Payslip & Payment',
      description: 'Automated payslip generation and secure payment processing directly to employees.',
    },
  ];

  const trustFeatures = [
    'Bank-level encryption for all data',
    'Automated compliance reporting',
    'Comprehensive audit trails',
    'Real-time payment tracking',
    'Multi-currency support',
    'Seamless integration capabilities',
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 to-gray-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
              Commission & Payroll, Simplified
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10">
              Automate your commission management and payroll processing with complete transparency, accuracy, and speed. Say goodbye to manual spreadsheets and hello to streamlined operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/login"
                className="bg-[#F4323D] text-white px-8 py-4 rounded-md hover:bg-[#d62d37] transition-colors inline-flex items-center justify-center gap-2"
              >
                Login to Dashboard
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white text-white px-8 py-4 rounded-md hover:bg-white hover:text-gray-900 transition-colors inline-flex items-center justify-center"
              >
                Request a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Key Benefits</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage commissions and payroll efficiently in one powerful platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-[#F4F4F4] p-8 rounded-lg hover:shadow-lg transition-shadow text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F4323D] rounded-full mb-4">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-3">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our streamlined four-step process ensures efficient commission management from submission to payment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {howItWorksSteps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="bg-white rounded-lg p-6 shadow-lg h-full">
                  <div className="flex items-center justify-center w-14 h-14 bg-[#F4323D] text-white rounded-lg mb-4">
                    <step.icon className="w-7 h-7" />
                  </div>
                  <div className="inline-block bg-[#F4F4F4] text-gray-700 px-3 py-1 rounded-full text-sm mb-3">
                    Step {step.number}
                  </div>
                  <h3 className="mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
                {index < howItWorksSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5">
                    <div className="w-8 h-0.5 bg-[#F4323D]"></div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/features"
              className="inline-flex items-center gap-2 text-[#F4323D] hover:text-[#d62d37] transition-colors"
            >
              Explore All Features
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-6">
                Trusted by Leading Organizations
              </h2>
              <p className="text-gray-600 mb-8">
                Our enterprise-grade platform is designed for professional business consultancies and organizations that demand accuracy, security, and reliability. Built with industry best practices and compliance standards in mind.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {trustFeatures.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#F4323D] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[#F4323D] hover:text-[#d62d37] transition-colors"
              >
                Learn more about our company
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-12 text-white">
              <div className="mb-8">
                <div className="text-5xl mb-2">98%</div>
                <p className="text-gray-300">Processing accuracy rate</p>
              </div>
              <div className="mb-8">
                <div className="text-5xl mb-2">75%</div>
                <p className="text-gray-300">Time saved on payroll</p>
              </div>
              <div className="mb-8">
                <div className="text-5xl mb-2">500+</div>
                <p className="text-gray-300">Companies trust our platform</p>
              </div>
              <Link
                to="/contact"
                className="bg-[#F4323D] text-white px-6 py-3 rounded-md hover:bg-[#d62d37] transition-colors inline-flex items-center gap-2"
              >
                Join Them Today
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[#F4323D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Ready to Transform Your Payroll Process?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Start streamlining your commission and payroll management today. Request a personalized demo or sign up for free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-[#F4323D] px-8 py-3 rounded-md hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              Request a Demo
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="border-2 border-white text-white px-8 py-3 rounded-md hover:bg-white hover:text-[#F4323D] transition-colors inline-flex items-center justify-center"
            >
              Login Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

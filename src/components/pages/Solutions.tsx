import { Link } from 'react-router-dom';
import { 
  Laptop, 
  Database, 
  Zap, 
  Lock, 
  BarChart, 
  Settings,
  ArrowRight,
  CheckCircle 
} from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function Solutions() {
  const platformFeatures = [
    {
      icon: Laptop,
      title: 'Unified Dashboard',
      description: 'Access all your business metrics and insights from a single, intuitive interface.',
    },
    {
      icon: Database,
      title: 'Data Integration',
      description: 'Seamlessly connect and sync data from multiple sources and systems.',
    },
    {
      icon: Zap,
      title: 'Automation Tools',
      description: 'Automate repetitive tasks and workflows to boost productivity.',
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Bank-level encryption and security protocols to protect your data.',
    },
    {
      icon: BarChart,
      title: 'Advanced Analytics',
      description: 'Powerful reporting and analytics tools for data-driven decisions.',
    },
    {
      icon: Settings,
      title: 'Custom Workflows',
      description: 'Create and manage custom workflows tailored to your processes.',
    },
  ];

  const useCases = [
    {
      title: 'Financial Services',
      description: 'Streamline financial operations, reporting, and compliance management.',
      benefits: [
        'Real-time financial dashboards',
        'Automated reconciliation',
        'Regulatory compliance tracking',
        'Risk management tools',
      ],
    },
    {
      title: 'Retail & E-commerce',
      description: 'Optimize inventory, sales tracking, and customer relationship management.',
      benefits: [
        'Inventory management',
        'Sales analytics and forecasting',
        'Customer insights',
        'Multi-channel integration',
      ],
    },
    {
      title: 'Professional Services',
      description: 'Manage projects, resources, and client relationships efficiently.',
      benefits: [
        'Project tracking and billing',
        'Resource allocation',
        'Client portal access',
        'Time tracking and reporting',
      ],
    },
    {
      title: 'Technology Companies',
      description: 'Accelerate development cycles and improve team collaboration.',
      benefits: [
        'Development pipeline management',
        'Team collaboration tools',
        'Performance monitoring',
        'API integration capabilities',
      ],
    },
  ];

  const integrations = [
    'Salesforce',
    'QuickBooks',
    'Slack',
    'Microsoft 365',
    'Google Workspace',
    'Zoom',
    'HubSpot',
    'Stripe',
    'Xero',
    'Zapier',
    'Asana',
    'Trello',
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl mb-6">SaaS Solutions That Scale</h1>
              <p className="text-lg text-gray-300 mb-8">
                Our cloud-based platform brings together all the tools you need to manage, analyze, and grow your business efficiently.
              </p>
              <Link
                to="/contact"
                className="bg-[#F4323D] text-white px-8 py-3 rounded-md hover:bg-[#d62d37] transition-colors inline-flex items-center gap-2"
              >
                Request a Demo
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="rounded-lg overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758695537300-cc5f7c85a578?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBhZHZpc29yeSUyMHNlcnZpY2VzfGVufDF8fHx8MTc2NzYzNjY1OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="SaaS Platform"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Platform Features</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to run your business more efficiently, all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {platformFeatures.map((feature) => (
              <div
                key={feature.title}
                className="bg-[#F4F4F4] rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <feature.icon className="w-12 h-12 text-[#F4323D] mb-4" />
                <h3 className="mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Industry Solutions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Tailored solutions for different industries and business needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase) => (
              <div
                key={useCase.title}
                className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <h3 className="mb-3">{useCase.title}</h3>
                <p className="text-gray-600 mb-6">{useCase.description}</p>
                <ul className="space-y-2">
                  {useCase.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-[#F4323D] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Seamless Integrations</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Connect with the tools you already use. Our platform integrates with leading business applications.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {integrations.map((integration) => (
              <div
                key={integration}
                className="bg-[#F4F4F4] rounded-lg p-6 text-center hover:shadow-md transition-shadow"
              >
                <p className="text-gray-800">{integration}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-gray-600">
              And many more through our API and webhook integrations
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Flexible Pricing Plans</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose the plan that fits your business needs. Scale up or down anytime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="mb-2">Starter</h3>
              <div className="mb-6">
                <span className="text-4xl">$99</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <span>Up to 10 users</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <span>Basic analytics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <span>Email support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <span>5 integrations</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="block w-full text-center border-2 border-[#F4323D] text-[#F4323D] px-6 py-3 rounded-md hover:bg-[#F4323D] hover:text-white transition-colors"
              >
                Get Started
              </Link>
            </div>

            {/* Professional Plan */}
            <div className="bg-[#F4323D] text-white rounded-lg p-8 shadow-xl transform md:scale-105">
              <div className="inline-block bg-white text-[#F4323D] px-3 py-1 rounded-full text-sm mb-4">
                Most Popular
              </div>
              <h3 className="mb-2">Professional</h3>
              <div className="mb-6">
                <span className="text-4xl">$299</span>
                <span className="opacity-90">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Up to 50 users</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Advanced analytics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Priority support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Unlimited integrations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Custom workflows</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="block w-full text-center bg-white text-[#F4323D] px-6 py-3 rounded-md hover:bg-gray-100 transition-colors"
              >
                Get Started
              </Link>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <h3 className="mb-2">Enterprise</h3>
              <div className="mb-6">
                <span className="text-4xl">Custom</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <span>Unlimited users</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <span>Custom analytics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <span>Dedicated support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <span>Custom integrations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <span>SLA guarantees</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="block w-full text-center border-2 border-[#F4323D] text-[#F4323D] px-6 py-3 rounded-md hover:bg-[#F4323D] hover:text-white transition-colors"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Experience the Platform Today</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            See how One Suite Advisory can transform your business operations with a free demo.
          </p>
          <Link
            to="/contact"
            className="bg-[#F4323D] text-white px-8 py-3 rounded-md hover:bg-[#d62d37] transition-colors inline-flex items-center gap-2"
          >
            Schedule Your Demo
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

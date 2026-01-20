import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  PieChart, 
  Cloud, 
  LineChart, 
  Users, 
  Shield,
  ArrowRight,
  CheckCircle 
} from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Briefcase,
      title: 'Business Advisory',
      description: 'Strategic guidance to help your business navigate complex challenges and seize opportunities.',
      features: [
        'Market analysis and research',
        'Competitive strategy development',
        'Business model optimization',
        'Growth planning and execution',
      ],
    },
    {
      icon: PieChart,
      title: 'Financial Consulting',
      description: 'Expert financial planning and analysis to ensure sustainable growth and profitability.',
      features: [
        'Financial modeling and forecasting',
        'Budget planning and management',
        'Investment analysis',
        'Risk assessment and mitigation',
      ],
    },
    {
      icon: Cloud,
      title: 'SaaS Platform',
      description: 'Comprehensive cloud-based solutions designed to streamline your operations and boost productivity.',
      features: [
        'Custom dashboard and analytics',
        'Automated workflow management',
        'Integration with existing tools',
        'Real-time collaboration features',
      ],
    },
    {
      icon: LineChart,
      title: 'Strategic Planning',
      description: 'Long-term strategic planning services to align your resources with your vision.',
      features: [
        'Vision and mission development',
        'Goal setting and KPI definition',
        'Resource allocation strategy',
        'Performance monitoring systems',
      ],
    },
    {
      icon: Users,
      title: 'Team Development',
      description: 'Build high-performing teams through our specialized training and development programs.',
      features: [
        'Leadership development',
        'Team building workshops',
        'Skills assessment and training',
        'Change management support',
      ],
    },
    {
      icon: Shield,
      title: 'Compliance & Governance',
      description: 'Ensure your business meets regulatory requirements and maintains best practices.',
      features: [
        'Regulatory compliance audits',
        'Policy development',
        'Risk management frameworks',
        'Corporate governance advisory',
      ],
    },
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Discovery',
      description: 'We start by understanding your business, challenges, and goals through in-depth consultation.',
    },
    {
      number: '02',
      title: 'Strategy',
      description: 'Our experts develop a customized strategy tailored to your specific needs and objectives.',
    },
    {
      number: '03',
      title: 'Implementation',
      description: 'We work alongside your team to implement solutions and ensure smooth adoption.',
    },
    {
      number: '04',
      title: 'Optimization',
      description: 'Continuous monitoring and refinement to maximize results and ROI.',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl mb-6">Our Services</h1>
            <p className="text-lg text-gray-300">
              Comprehensive solutions designed to drive your business forward. From strategic advisory to cutting-edge SaaS platforms, we have everything you need.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-[#F4F4F4] rounded-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="w-14 h-14 bg-[#F4323D] rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-[#F4323D] flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Our Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A proven methodology that delivers consistent results for our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F4323D] text-white rounded-full mb-4">
                    <span className="text-xl">{step.number}</span>
                  </div>
                  <h3 className="mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gray-300">
                    <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-6">Why Choose Our Services</h2>
              <p className="text-gray-600 mb-6">
                We combine industry expertise with innovative technology to deliver exceptional value to our clients.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="mb-1">Proven Track Record</h4>
                    <p className="text-gray-600 text-sm">Over 15 years of success helping businesses achieve their goals.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="mb-1">Expert Team</h4>
                    <p className="text-gray-600 text-sm">Industry veterans with deep expertise across multiple sectors.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="mb-1">Customized Solutions</h4>
                    <p className="text-gray-600 text-sm">Tailored strategies designed specifically for your business needs.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#F4323D] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="mb-1">Ongoing Support</h4>
                    <p className="text-gray-600 text-sm">Continuous support and optimization to ensure lasting success.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#F4323D] to-[#d62d37] rounded-lg p-8 text-white">
              <h3 className="text-2xl mb-4">Ready to Get Started?</h3>
              <p className="mb-6 opacity-90">
                Schedule a free consultation to discuss how our services can help your business thrive.
              </p>
              <Link
                to="/contact"
                className="bg-white text-[#F4323D] px-6 py-3 rounded-md hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
              >
                Contact Us Today
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

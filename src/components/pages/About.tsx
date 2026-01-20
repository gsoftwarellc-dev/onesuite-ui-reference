import { Link } from 'react-router-dom';
import { Shield, Target, Users, Award, CheckCircle, ArrowRight } from 'lucide-react';

export function About() {
  const coreValues = [
    {
      icon: Shield,
      title: 'Governance',
      description: 'We build systems that enforce proper approval workflows, audit trails, and compliance standards at every level.',
    },
    {
      icon: Target,
      title: 'Transparency',
      description: 'Full visibility into commission processes ensures trust between consultants, managers, and finance teams.',
    },
    {
      icon: Users,
      title: 'Automation',
      description: 'Streamlined workflows reduce manual errors and free your team to focus on strategic work.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We are committed to delivering enterprise-grade solutions that meet the highest professional standards.',
    },
  ];

  const whyChooseUs = [
    'Built specifically for Singapore business consultancies',
    'Designed around best-practice governance frameworks',
    'Eliminates manual spreadsheet-based processes',
    'Reduces payroll processing time by up to 75%',
    'Complete audit trail for compliance requirements',
    'Role-based access controls for data security',
  ];

  const milestones = [
    {
      year: '2011',
      title: 'Founded',
      description: 'Established in Singapore to serve the growing consultancy sector',
    },
    {
      year: '2015',
      title: 'Platform Launch',
      description: 'Launched our commission management platform',
    },
    {
      year: '2020',
      title: 'Major Upgrade',
      description: 'Introduced automated approval workflows and real-time tracking',
    },
    {
      year: '2026',
      title: 'Serving 500+',
      description: 'Trusted by over 500 organizations across the region',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl mb-6">About One Suite Advisory</h1>
            <p className="text-lg text-gray-300">
              A Singapore-based consultancy dedicated to transforming commission and payroll management through automation, governance, and transparency.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl md:text-4xl mb-6">Who We Are</h2>
            <p className="text-gray-700 mb-4">
              One Suite Advisory Pte Ltd is a Singapore-based professional consultancy specializing in commission and payroll management solutions. Since our establishment in 2011, we have been dedicated to helping organizations streamline their financial operations through technology-driven platforms.
            </p>
            <p className="text-gray-700 mb-4">
              Our platform was born from a clear need in the consultancy sector: the challenge of managing complex commission structures, approval workflows, and payroll processing efficiently while maintaining proper governance and transparency. Traditional spreadsheet-based approaches were prone to errors, lacked proper audit trails, and consumed valuable time that could be better spent on strategic initiatives.
            </p>
            <p className="text-gray-700">
              Today, we serve over 500 organizations across Singapore and the Asia-Pacific region, providing them with enterprise-grade tools that automate commission tracking, enforce approval workflows, and ensure complete transparency from submission to payment.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Our Core Principles</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Every feature we build and decision we make is guided by these fundamental values.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#F4323D] rounded-full mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-6">Our Mission</h2>
              <p className="text-gray-700 mb-6">
                To empower organizations with technology solutions that bring structure, transparency, and efficiency to commission and payroll management.
              </p>
              <p className="text-gray-700 mb-6">
                We believe that proper governance and automation should not be complex or expensive. Our platform makes enterprise-grade commission management accessible to organizations of all sizes, ensuring that every stakeholder—from consultants to finance teams—has the tools and visibility they need to succeed.
              </p>
              <p className="text-gray-700">
                By eliminating manual processes and providing real-time insights, we help our clients reduce errors, save time, and maintain the highest standards of financial governance.
              </p>
            </div>
            <div className="bg-[#F4F4F4] rounded-lg p-8">
              <h3 className="mb-6">Why Choose Us</h3>
              <div className="space-y-3">
                {whyChooseUs.map((reason) => (
                  <div key={reason} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#F4323D] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{reason}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Our Journey</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From a vision to transform commission management to serving hundreds of organizations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className="relative">
                <div className="bg-white rounded-lg shadow-lg p-6 h-full">
                  <div className="inline-block bg-[#F4323D] text-white px-4 py-2 rounded-full mb-4">
                    {milestone.year}
                  </div>
                  <h3 className="mb-2">{milestone.title}</h3>
                  <p className="text-gray-600 text-sm">{milestone.description}</p>
                </div>
                {index < milestones.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gray-300">
                    <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment to Singapore */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Committed to Singapore Business Excellence</h2>
          <p className="text-gray-700 mb-6">
            As a Singapore-based company, we understand the unique needs of local consultancies and professional services firms. Our platform is designed to comply with Singapore employment regulations and accounting standards, while providing the flexibility to support diverse commission structures.
          </p>
          <p className="text-gray-700">
            We are proud to contribute to Singapore's reputation as a hub for business innovation and professional excellence.
          </p>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-8 md:p-12 text-white">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl mb-6">Our Commitment to You</h2>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-1">Continuous Innovation</h3>
                    <p className="text-gray-300 text-sm">We constantly enhance our platform based on client feedback and industry best practices.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-1">Reliable Support</h3>
                    <p className="text-gray-300 text-sm">Our team is always available to ensure your operations run smoothly.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-1">Data Security</h3>
                    <p className="text-gray-300 text-sm">Your financial data is protected with bank-level encryption and security protocols.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-1">Transparent Pricing</h3>
                    <p className="text-gray-300 text-sm">No hidden fees, no surprises—just honest, straightforward pricing.</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/features"
                  className="bg-[#F4323D] text-white px-8 py-3 rounded-md hover:bg-[#d62d37] transition-colors inline-flex items-center justify-center gap-2"
                >
                  Explore Features
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/contact"
                  className="bg-white text-gray-900 px-8 py-3 rounded-md hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
                >
                  Get in Touch
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[#F4323D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">Ready to Transform Your Commission Management?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Join the growing number of organizations that trust One Suite Advisory for their commission and payroll needs.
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
              to="/"
              className="border-2 border-white text-white px-8 py-3 rounded-md hover:bg-white hover:text-[#F4323D] transition-colors inline-flex items-center justify-center"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

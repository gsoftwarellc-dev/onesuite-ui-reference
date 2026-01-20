import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, ArrowRight } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      message: '',
    });
    setIsSubmitted(false);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Office Address',
      details: ['One Suite Advisory Pte Ltd', '123 Robinson Road', '#15-01', 'Singapore 068899'],
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@onesuiteadvisory.com.sg', 'support@onesuiteadvisory.com.sg'],
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+65 6123 4567', '+65 6123 4568'],
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday - Sunday: Closed'],
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl mb-6">Contact Us</h1>
            <p className="text-lg text-gray-300">
              Get in touch with our team. We're here to answer your questions and help you get started with our commission management platform.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              {!isSubmitted ? (
                <div>
                  <h2 className="text-3xl md:text-4xl mb-4">Send Us a Message</h2>
                  <p className="text-gray-600 mb-8">
                    Fill out the form below and our team will get back to you within 24 hours.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block mb-2 text-gray-700">
                        Name <span className="text-[#F4323D]">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block mb-2 text-gray-700">
                        Email <span className="text-[#F4323D]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent"
                        placeholder="your.email@company.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block mb-2 text-gray-700">
                        Message <span className="text-[#F4323D]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent resize-none"
                        placeholder="Tell us about your needs or ask us a question..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#F4323D] text-white px-8 py-4 rounded-md hover:bg-[#d62d37] transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h2 className="text-3xl mb-4">Thank You!</h2>
                  <p className="text-gray-600 mb-6">
                    Your message has been successfully sent. Our team will review your inquiry and get back to you within 24 hours.
                  </p>
                  <div className="bg-[#F4F4F4] rounded-lg p-6 mb-6">
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>Name:</strong> {formData.name}
                    </p>
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>Email:</strong> {formData.email}
                    </p>
                    <p className="text-sm text-gray-700">
                      <strong>Message:</strong> {formData.message}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={handleReset}
                      className="flex-1 bg-[#F4323D] text-white px-6 py-3 rounded-md hover:bg-[#d62d37] transition-colors"
                    >
                      Send Another Message
                    </button>
                    <Link
                      to="/"
                      className="flex-1 bg-gray-200 text-gray-900 px-6 py-3 rounded-md hover:bg-gray-300 transition-colors inline-flex items-center justify-center"
                    >
                      Back to Home
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl md:text-4xl mb-4">Get in Touch</h2>
              <p className="text-gray-600 mb-8">
                Prefer to reach out directly? Use any of the contact methods below.
              </p>

              <div className="space-y-6">
                {contactInfo.map((info) => (
                  <div
                    key={info.title}
                    className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#F4323D] rounded-lg flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="mb-2">{info.title}</h3>
                        {info.details.map((detail, index) => (
                          <p key={index} className="text-gray-600 text-sm">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional CTA */}
              <div className="mt-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg p-8 text-white">
                <h3 className="text-2xl mb-4">Ready to Get Started?</h3>
                <p className="text-gray-300 mb-6">
                  Already have an account? Log in to access your commission management dashboard.
                </p>
                <Link
                  to="/login"
                  className="bg-[#F4323D] text-white px-8 py-3 rounded-md hover:bg-[#d62d37] transition-colors inline-flex items-center justify-center gap-2 w-full"
                >
                  Go to Login
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Common Questions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Before reaching out, you might find your answer here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-[#F4F4F4] rounded-lg p-6">
              <h3 className="mb-2">How quickly can we get started?</h3>
              <p className="text-gray-600 text-sm">
                Most organizations are up and running within 2-3 weeks, including setup, training, and data migration.
              </p>
            </div>
            <div className="bg-[#F4F4F4] rounded-lg p-6">
              <h3 className="mb-2">Do you offer training?</h3>
              <p className="text-gray-600 text-sm">
                Yes, we provide comprehensive training for all user roles, including administrators, managers, and consultants.
              </p>
            </div>
            <div className="bg-[#F4F4F4] rounded-lg p-6">
              <h3 className="mb-2">Is my data secure?</h3>
              <p className="text-gray-600 text-sm">
                Absolutely. We use bank-level encryption, secure hosting in Singapore, and maintain strict compliance with data protection regulations.
              </p>
            </div>
            <div className="bg-[#F4F4F4] rounded-lg p-6">
              <h3 className="mb-2">Can I schedule a demo?</h3>
              <p className="text-gray-600 text-sm">
                Yes! Contact us using the form above and mention you'd like a demo. We'll arrange a personalized walkthrough.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[#F4323D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl mb-6">We're Here to Help</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Whether you have questions about features, pricing, or implementation, our team is ready to assist you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/features"
              className="bg-white text-[#F4323D] px-8 py-3 rounded-md hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              Explore Features
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/about"
              className="border-2 border-white text-white px-8 py-3 rounded-md hover:bg-white hover:text-[#F4323D] transition-colors inline-flex items-center justify-center"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-[#F4323D] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">OS</span>
              </div>
              <div>
                <div className="font-bold">One Suite Advisory</div>
                <div className="text-xs text-gray-400">Pte Ltd</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Empowering businesses with strategic advisory and innovative SaaS solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm">
                Home
              </Link>
              <Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">
                About Us
              </Link>
              <Link to="/services" className="text-gray-400 hover:text-white transition-colors text-sm">
                Services
              </Link>
              <Link to="/solutions" className="text-gray-400 hover:text-white transition-colors text-sm">
                Solutions
              </Link>
              <Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">
                Contact
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <nav className="flex flex-col gap-2">
              <Link to="/services" className="text-gray-400 hover:text-white transition-colors text-sm">
                Business Advisory
              </Link>
              <Link to="/services" className="text-gray-400 hover:text-white transition-colors text-sm">
                Financial Consulting
              </Link>
              <Link to="/services" className="text-gray-400 hover:text-white transition-colors text-sm">
                SaaS Solutions
              </Link>
              <Link to="/services" className="text-gray-400 hover:text-white transition-colors text-sm">
                Strategic Planning
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <div className="flex flex-col gap-3">
              <a href="mailto:info@onesuiteadvisory.com" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
                <Mail className="w-4 h-4" />
                info@onesuiteadvisory.com
              </a>
              <a href="tel:+6512345678" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
                <Phone className="w-4 h-4" />
                +65 1234 5678
              </a>
              <div className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Singapore</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 One Suite Advisory Pte Ltd. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

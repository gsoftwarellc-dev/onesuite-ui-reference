import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import logo from 'figma:asset/b7cb3e61816135762420d6768d19d3737c91e925.png';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src={logo} alt="One Suite Advisory" className="h-12 w-12" />
            <span className="text-xl text-gray-900">One Suite Advisory</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/features" className="text-gray-700 hover:text-[#F4323D] transition-colors">
              Features
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-[#F4323D] transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-[#F4323D] transition-colors">
              Contact
            </Link>
            <Link
              to="/login"
              className="px-6 py-2 bg-[#F4323D] text-white rounded-lg hover:bg-[#d62d37] transition-colors"
            >
              Login
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <Link
              to="/features"
              className="text-gray-700 hover:text-[#F4323D] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              to="/about"
              className="text-gray-700 hover:text-[#F4323D] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-gray-700 hover:text-[#F4323D] transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Link
              to="/login"
              className="px-6 py-2 bg-[#F4323D] text-white rounded-lg hover:bg-[#d62d37] transition-colors text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Login
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
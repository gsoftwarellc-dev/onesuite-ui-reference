import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, CheckCircle, ArrowLeft } from 'lucide-react';
import logo from 'figma:asset/b7cb3e61816135762420d6768d19d3737c91e925.png';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate sending reset email
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)]">
      <section className="flex-grow flex items-center justify-center py-16">
        <div className="max-w-md w-full mx-auto px-4 sm:px-6 lg:px-8">
          {!isSubmitted ? (
            /* Reset Request Form */
            <div className="bg-white rounded-lg shadow-xl p-8 md:p-10">
              {/* Logo */}
              <div className="flex justify-center mb-6">
                <div className="w-32 h-32 bg-white rounded-full shadow-lg flex items-center justify-center p-4">
                  <img src={logo} alt="One Suite Advisory" className="w-full h-full object-contain" />
                </div>
              </div>

              <div className="mb-8">
                <h1 className="text-3xl md:text-4xl mb-2">Forgot Password?</h1>
                <p className="text-gray-600">
                  No worries! Enter your email address and we'll send you instructions to reset your password.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block mb-2 text-gray-700">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <Mail className="w-5 h-5" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="you@company.com"
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent bg-white"
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    We'll send a password reset link to this email
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#F4323D] text-white px-6 py-3 rounded-md hover:bg-[#d62d37] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Reset Link</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>

              {/* Back to Login */}
              <div className="mt-6 text-center">
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-gray-900 inline-flex items-center gap-2 text-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Login</span>
                </Link>
              </div>
            </div>
          ) : (
            /* Confirmation Message */
            <div className="bg-white rounded-lg shadow-xl p-8 md:p-10 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              
              <h1 className="text-3xl mb-4">Check Your Email</h1>
              
              <p className="text-gray-600 mb-6">
                We've sent password reset instructions to:
              </p>
              
              <div className="bg-[#F4F4F4] rounded-lg p-4 mb-6">
                <p className="text-gray-900">{email}</p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-left">
                  <p className="text-blue-900 mb-2">
                    <strong>Next steps:</strong>
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-blue-800">
                    <li>Check your email inbox (and spam folder)</li>
                    <li>Click the reset link in the email</li>
                    <li>Create a new secure password</li>
                  </ol>
                </div>
                
                <p className="text-sm text-gray-600">
                  The reset link will expire in 1 hour for security reasons.
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  Didn't receive the email?
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="w-full bg-white border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Try Another Email
                </button>
                <Link
                  to="/login"
                  className="block text-[#F4323D] hover:text-[#d62d37] text-sm"
                >
                  Back to Login
                </Link>
              </div>
            </div>
          )}

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Need help?{' '}
              <Link to="/contact" className="text-[#F4323D] hover:text-[#d62d37]">
                Contact Support
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
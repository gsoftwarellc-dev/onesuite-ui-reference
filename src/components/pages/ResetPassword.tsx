import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Eye, EyeOff, CheckCircle, ArrowRight } from 'lucide-react';

export function ResetPassword() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<{
    password?: string;
    confirmPassword?: string;
  }>({});

  const validatePassword = (password: string) => {
    const errors = [];
    if (password.length < 8) {
      errors.push('At least 8 characters');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('One uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('One lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('One number');
    }
    return errors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear errors when user types
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: { password?: string; confirmPassword?: string } = {};
    
    // Validate password
    const passwordErrors = validatePassword(formData.password);
    if (passwordErrors.length > 0) {
      newErrors.password = 'Password must have: ' + passwordErrors.join(', ');
    }
    
    // Check if passwords match
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsLoading(true);
    
    // Simulate password reset
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1000);
  };

  const handleGoToLogin = () => {
    navigate('/login');
  };

  const passwordStrength = () => {
    const password = formData.password;
    if (!password) return { strength: 0, label: '', color: '' };
    
    const errors = validatePassword(password);
    const strength = ((4 - errors.length) / 4) * 100;
    
    if (strength === 100) return { strength, label: 'Strong', color: 'bg-green-500' };
    if (strength >= 75) return { strength, label: 'Good', color: 'bg-blue-500' };
    if (strength >= 50) return { strength, label: 'Fair', color: 'bg-yellow-500' };
    return { strength, label: 'Weak', color: 'bg-red-500' };
  };

  const strength = passwordStrength();

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)]">
      <section className="flex-grow flex items-center justify-center py-16">
        <div className="max-w-md w-full mx-auto px-4 sm:px-6 lg:px-8">
          {!isSuccess ? (
            /* Reset Password Form */
            <div className="bg-white rounded-lg shadow-xl p-8 md:p-10">
              <div className="mb-8">
                <h1 className="text-3xl md:text-4xl mb-2">Reset Password</h1>
                <p className="text-gray-600">
                  Create a new secure password for your account.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* New Password Field */}
                <div>
                  <label htmlFor="password" className="block mb-2 text-gray-700">
                    New Password
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <Lock className="w-5 h-5" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      placeholder="Enter new password"
                      className={`w-full pl-11 pr-11 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent bg-white ${
                        errors.password ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  
                  {/* Password Strength Indicator */}
                  {formData.password && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600">Password strength:</span>
                        <span className={`text-xs ${
                          strength.label === 'Strong' ? 'text-green-600' :
                          strength.label === 'Good' ? 'text-blue-600' :
                          strength.label === 'Fair' ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
                          {strength.label}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${strength.color} transition-all duration-300`}
                          style={{ width: `${strength.strength}%` }}
                        />
                      </div>
                    </div>
                  )}
                  
                  {errors.password && (
                    <p className="text-sm text-red-600 mt-2">{errors.password}</p>
                  )}
                </div>

                {/* Confirm Password Field */}
                <div>
                  <label htmlFor="confirmPassword" className="block mb-2 text-gray-700">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <Lock className="w-5 h-5" />
                    </div>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      placeholder="Confirm new password"
                      className={`w-full pl-11 pr-11 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#F4323D] focus:border-transparent bg-white ${
                        errors.confirmPassword ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-sm text-red-600 mt-2">{errors.confirmPassword}</p>
                  )}
                </div>

                {/* Password Requirements */}
                <div className="bg-[#F4F4F4] rounded-lg p-4">
                  <p className="text-sm text-gray-700 mb-2">
                    Password must contain:
                  </p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li className="flex items-center gap-2">
                      <span className={formData.password.length >= 8 ? 'text-green-600' : 'text-gray-400'}>
                        {formData.password.length >= 8 ? '✓' : '○'}
                      </span>
                      At least 8 characters
                    </li>
                    <li className="flex items-center gap-2">
                      <span className={/[A-Z]/.test(formData.password) ? 'text-green-600' : 'text-gray-400'}>
                        {/[A-Z]/.test(formData.password) ? '✓' : '○'}
                      </span>
                      One uppercase letter
                    </li>
                    <li className="flex items-center gap-2">
                      <span className={/[a-z]/.test(formData.password) ? 'text-green-600' : 'text-gray-400'}>
                        {/[a-z]/.test(formData.password) ? '✓' : '○'}
                      </span>
                      One lowercase letter
                    </li>
                    <li className="flex items-center gap-2">
                      <span className={/[0-9]/.test(formData.password) ? 'text-green-600' : 'text-gray-400'}>
                        {/[0-9]/.test(formData.password) ? '✓' : '○'}
                      </span>
                      One number
                    </li>
                  </ul>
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
                      <span>Resetting...</span>
                    </>
                  ) : (
                    <>
                      <span>Reset Password</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>

              {/* Back to Login */}
              <div className="mt-6 text-center">
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-gray-900 text-sm"
                >
                  Back to Login
                </Link>
              </div>
            </div>
          ) : (
            /* Success Message */
            <div className="bg-white rounded-lg shadow-xl p-8 md:p-10 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              
              <h1 className="text-3xl mb-4">Password Reset Successful!</h1>
              
              <p className="text-gray-600 mb-8">
                Your password has been successfully reset. You can now log in with your new password.
              </p>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 text-sm text-left">
                <p className="text-blue-900 mb-2">
                  <strong>Security tip:</strong>
                </p>
                <p className="text-blue-800">
                  Remember to keep your password secure and never share it with anyone. Consider using a password manager to keep track of your credentials.
                </p>
              </div>

              <button
                onClick={handleGoToLogin}
                className="w-full bg-[#F4323D] text-white px-6 py-3 rounded-md hover:bg-[#d62d37] transition-colors flex items-center justify-center gap-2"
              >
                <span>Go to Login</span>
                <ArrowRight className="w-5 h-5" />
              </button>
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

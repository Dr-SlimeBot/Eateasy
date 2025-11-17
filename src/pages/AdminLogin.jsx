import React, { useState } from 'react';
import { Mail, Lock, AlertCircle, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function AdminLogin() {
  const navigate = useNavigate();
  // Store admin login credentials
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  // Toggle password visibility

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Basic validation - make sure both fields are filled
    if (!formData.email || !formData.password) {
      setError('Please enter both email and password');
      setLoading(false);
      return;
    }

    // Simulate admin login process
    setTimeout(() => {
      console.log('Admin login attempt:', formData);
      // Redirect to admin dashboard
      navigate('/admin/dashboard');
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md mx-auto">
        
        {/* Logo and Header */}
        <div className="text-center mb-6 sm:mb-8 animate-fade-in">
          <img 
            src="/Uz-logo.png"
            alt="University of Zimbabwe"
            className="h-20 sm:h-24 lg:h-28 w-auto mx-auto mb-3 sm:mb-4"
            onClick={() => navigate('/')}
            style={{cursor: 'pointer'}}
          />
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2" style={{color: '#1e3a8a'}}>
            Admin Login
          </h1>
          <p className="text-sm sm:text-base lg:text-lg" style={{color: '#4b5563'}}>
            EatEasy - University of Zimbabwe
          </p>
          {/**Warning badge for restricted access */}
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium" style={{backgroundColor: '#fef2f2', color: '#dc2626'}}>
            <ShieldAlert className="w-3 h-3" />
            Restricted Access
          </div>
        </div>

        {/* Login Form - red border to indicate admin level*/}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-10 animate-slide-up" style={{borderTop: '4px solid #dc2626'}}>
          <div className="space-y-5 sm:space-y-6">
            
            {/* Email Input */}
            <div>
              <label className="block text-sm sm:text-base font-medium mb-2" style={{color: '#374151'}}>
                Admin Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6" style={{color: '#9ca3af'}} />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="admin@uz.ac.zw"
                  className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 border rounded-lg outline-none transition text-sm sm:text-base"
                  style={{borderColor: '#d1d5db'}}
                  onFocus={(e) => e.target.style.borderColor = '#dc2626'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm sm:text-base font-medium mb-2" style={{color: '#374151'}}>
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6" style={{color: '#9ca3af'}} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="Enter your password"
                  className="w-full pl-10 sm:pl-12 pr-12 sm:pr-14 py-3 sm:py-4 border rounded-lg outline-none transition text-sm sm:text-base"
                  style={{borderColor: '#d1d5db'}}
                  onFocus={(e) => e.target.style.borderColor = '#dc2626'}
                  onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                />
                {/**show/hide passsword toggle */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  style={{color: '#9ca3af'}}
                >
                  {showPassword ? <EyeOff className="w-5 h-5 sm:w-6 sm:h-6" /> : <Eye className="w-5 h-5 sm:w-6 sm:h-6" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2 p-3 sm:p-4 rounded-lg animate-shake" style={{backgroundColor: '#fef2f2', color: '#dc2626'}}>
                <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                <span className="text-sm sm:text-base">{error}</span>
              </div>
            )}

            {/* Submit Button - red theme for admin*/}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              style={{backgroundColor: '#dc2626', color: 'white', border: 'none', cursor: 'pointer'}}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Logging in...
                </span>
              ) : (
                'Login'
              )}
            </button>
          </div>

          {/* Additional Links */}
          <div className="mt-5 sm:mt-6 text-center space-y-3">
            <button 
              onClick={() => navigate('/forgot-password')}
              className="text-sm sm:text-base transition-colors"
              style={{color: '#1e3a8a', background: 'none', border: 'none', cursor: 'pointer'}}
              onMouseEnter={(e) => e.target.style.color = '#dc2626'}
              onMouseLeave={(e) => e.target.style.color = '#1e3a8a'}
            >
              Forgot Password?
            </button>
            <div className="pt-3 sm:pt-4" style={{borderTop: '1px solid #e5e7eb'}}>
              <p className="text-sm sm:text-base mb-2" style={{color: '#6b7280'}}>
                Login as:
              </p>
              <div className="flex gap-3 justify-center text-sm sm:text-base">
                <button onClick={() => navigate('/student-login')} className="transition-colors" style={{color: '#1e3a8a', background: 'none', border: 'none', cursor: 'pointer'}}>Student</button>
                <span style={{color: '#d1d5db'}}>|</span>
                <button onClick={() => navigate('/staff-login')} className="transition-colors" style={{color: '#1e3a8a', background: 'none', border: 'none', cursor: 'pointer'}}>Staff</button>
              </div>
            </div>
          </div>
        </div>

        {/* Back to home link */}
        <div className="mt-5 sm:mt-6 text-center">
          <button 
            onClick={() => navigate('/')}
            className="text-sm sm:text-base font-medium transition-colors"
            style={{color: '#1e3a8a', background: 'none', border: 'none', cursor: 'pointer'}}
            onMouseEnter={(e) => e.target.style.color = '#dc2626'}
            onMouseLeave={(e) => e.target.style.color = '#1e3a8a'}
          >
            ← Back to Home
          </button>
        </div>
      </div>

      {/**custom css animationss */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-fade-in { animation: fade-in 0.6s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out; }
        .animate-shake { animation: shake 0.4s ease-out; }
      `}</style>
    </div>
  );
}
import React, { useState } from 'react';
import { Mail, Lock, LogIn, ArrowLeft } from 'lucide-react';

function Login() {
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [currentPage, setCurrentPage] = useState('login');
  const [email, setEmail] = useState('');
  const [forgotPasswordMessage, setForgotPasswordMessage] = useState(null);
  const [forgotPasswordError, setForgotPasswordError] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('Sorry, the server is not responding. Please try again.');
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    setForgotPasswordMessage('We have sent a password reset link to your email. Please check.');
    setForgotPasswordError(null);
  };

  const renderContent = () => {
    if (currentPage === 'login') {
      return (
        <>
          <div>
            <h2 className="text-center text-3xl font-extrabold text-[#0b1b35]">
              Sign in to your account
            </h2>
          </div>
          
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm" role="alert">
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div className="rounded-md shadow-sm -space-y-px">
              <div>
                <label htmlFor="email-address" className="sr-only">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </div>
                  <input
                    id="email-address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="appearance-none rounded-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                    placeholder="Email Address"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="password" className="sr-only">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" aria-hidden="true" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    className="appearance-none rounded-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                    placeholder="Password"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="show-password"
                  name="show-password"
                  type="checkbox"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                  className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
                />
                <label htmlFor="show-password" className="ml-2 block text-sm text-gray-900">
                  Show password
                </label>
              </div>

              {/* <div className="text-sm">
                <a href="#" className="font-medium text-orange-500 hover:text-orange-600" onClick={(e) => { e.preventDefault(); setCurrentPage('forgot-password'); }}>
                  Forgot password?
                </a>
              </div> */}
            </div>

            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors duration-200"
              >
                <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                  <LogIn className="h-5 w-5 text-orange-300 group-hover:text-white" aria-hidden="true" />
                </span>
                Sign In
              </button>
            </div>
          </form>
          {/* <p className="mt-2 text-center text-sm text-gray-600">
            Or 
            <a href="#" className="font-medium text-orange-500 hover:text-orange-600">
              register for a new account
            </a>
          </p> */}
        </>
      );
    } else if (currentPage === 'forgot-password') {
      return (
        <div className="w-full">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-[#0b1b35]">
              Forgot Password
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Enter your email address to receive a password reset link.
            </p>
          </div>
          
          {forgotPasswordMessage && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative text-sm mb-4" role="alert">
              <span className="block sm:inline">{forgotPasswordMessage}</span>
            </div>
          )}

          {forgotPasswordError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm mb-4" role="alert">
              <span className="block sm:inline">{forgotPasswordError}</span>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleForgotPassword}>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" aria-hidden="true" />
              </div>
              <input
                id="email-forgot"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-orange-500 focus:border-orange-500 focus:z-10 sm:text-sm"
                placeholder="Email Address"
              />
            </div>
            
            <div>
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors duration-200"
              >
                Send Reset Link
              </button>
            </div>
          </form>
          
          <div className="mt-6 text-center text-sm">
            <a href="#" className="font-medium text-orange-500 hover:text-orange-600 flex items-center justify-center gap-1" onClick={(e) => { e.preventDefault(); setCurrentPage('login'); }}>
              <ArrowLeft size={16} />
              Back to sign in
            </a>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="flex items-center justify-center bg-gray-100 pt-24 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 p-10 bg-white rounded-xl shadow-lg">
        {renderContent()}
      </div>
    </div>
  );
}

export default Login;

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';

export default function AuthPage({ onBackToLanding }) {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register } = useAuth();
  
  // Login form state
  const [loginData, setLoginData] = useState({ username: 'admin', password: 'password123' });
  const [loginErrors, setLoginErrors] = useState({});
  const [loginLoading, setLoginLoading] = useState(false);

  // Register form state
  const [registerData, setRegisterData] = useState({
    username: '',
    password: '',
    name: '',
    phone: '',
    state: 'Kerala',
    district: 'Palakkad',
    preferred_language: 'Malayalam'
  });
  const [registerErrors, setRegisterErrors] = useState({});
  const [registerLoading, setRegisterLoading] = useState(false);

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
    setLoginErrors({ ...loginErrors, [e.target.name]: '' });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
    setRegisterErrors({ ...registerErrors, [e.target.name]: '' });
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!loginData.username.trim()) errors.username = 'Username is required';
    if (!loginData.password) errors.password = 'Password is required';
    
    if (Object.keys(errors).length > 0) {
      setLoginErrors(errors);
      return;
    }

    setLoginLoading(true);
    const success = await login(loginData.username, loginData.password);
    setLoginLoading(false);
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!registerData.username.trim()) errors.username = 'Username is required';
    if (!registerData.password || registerData.password.length < 5) errors.password = 'Password must be at least 5 characters';
    if (!registerData.name.trim()) errors.name = 'Full name is required';
    if (!registerData.phone.trim()) errors.phone = 'Phone number is required';

    if (Object.keys(errors).length > 0) {
      setRegisterErrors(errors);
      return;
    }

    setRegisterLoading(true);
    const success = await register(registerData);
    setRegisterLoading(false);
    if (success) {
      setIsLogin(true);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian text-gray-100 flex flex-col items-center justify-center p-4 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-emerald-600/10 rounded-full blur-[80px] -z-10" />

      {/* Brand click back */}
      <button 
        onClick={onBackToLanding}
        className="absolute top-6 left-6 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
      >
        <span>← Back to Landing</span>
      </button>

      <Card className="w-full max-w-md bg-obsidian-surface border border-white/5 shadow-2xl p-8" hoverable={false}>
        {/* Header logo */}
        <div className="flex flex-col items-center text-center mb-8">
          <span className="text-4xl mb-2">🌱</span>
          <h2 className="text-2xl font-secondary font-bold text-white tracking-tight">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-xs text-gray-500 font-primary mt-1">
            {isLogin ? 'Enter credentials to manage your plot.' : 'Register plot telemetry parameters.'}
          </p>
        </div>

        {isLogin ? (
          <form onSubmit={handleLoginSubmit} className="flex flex-col">
            <Input
              label="Username"
              id="login_username"
              name="username"
              value={loginData.username}
              onChange={handleLoginChange}
              error={loginErrors.username}
              required
            />
            <Input
              label="Password"
              id="login_password"
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleLoginChange}
              error={loginErrors.password}
              required
            />
            <div className="flex justify-between items-center mb-6 text-xs text-gray-400 font-primary font-medium">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" className="rounded border-white/10 bg-obsidian text-emerald-600 focus:ring-emerald-500/20" defaultChecked />
                Remember Me
              </label>
              <a href="#" className="text-emerald-400 hover:text-emerald-300">Forgot Password?</a>
            </div>
            <Button type="submit" variant="primary" loading={loginLoading} className="w-full py-3 mb-4">
              Access Dashboard
            </Button>
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit} className="flex flex-col max-h-[60vh] overflow-y-auto pr-1">
            <Input
              label="Username"
              id="reg_username"
              name="username"
              value={registerData.username}
              onChange={handleRegisterChange}
              error={registerErrors.username}
              required
            />
            <Input
              label="Password"
              id="reg_password"
              type="password"
              name="password"
              value={registerData.password}
              onChange={handleRegisterChange}
              error={registerErrors.password}
              required
            />
            <Input
              label="Full Name"
              id="reg_name"
              name="name"
              value={registerData.name}
              onChange={handleRegisterChange}
              error={registerErrors.name}
              required
            />
            <Input
              label="Phone Number"
              id="reg_phone"
              name="phone"
              value={registerData.phone}
              onChange={handleRegisterChange}
              error={registerErrors.phone}
              required
            />
            <Input
              label="State"
              id="reg_state"
              name="state"
              value={registerData.state}
              onChange={handleRegisterChange}
              options={[
                { value: 'Kerala', label: 'Kerala' },
                { value: 'Tamil Nadu', label: 'Tamil Nadu' },
                { value: 'Karnataka', label: 'Karnataka' }
              ]}
            />
            <Input
              label="District"
              id="reg_district"
              name="district"
              value={registerData.district}
              onChange={handleRegisterChange}
              options={[
                { value: 'Palakkad', label: 'Palakkad' },
                { value: 'Malappuram', label: 'Malappuram' },
                { value: 'Coimbatore', label: 'Coimbatore' }
              ]}
            />
            <Input
              label="Preferred Language"
              id="reg_lang"
              name="preferred_language"
              value={registerData.preferred_language}
              onChange={handleRegisterChange}
              options={[
                { value: 'Malayalam', label: 'Malayalam' },
                { value: 'English', label: 'English' }
              ]}
            />
            <Button type="submit" variant="primary" loading={registerLoading} className="w-full py-3 mb-4 mt-2">
              Register Account
            </Button>
          </form>
        )}

        <div className="text-center text-xs text-gray-500 font-primary font-medium mt-4">
          {isLogin ? (
            <>
              Don't have an account?{' '}
              <button onClick={() => setIsLogin(false)} className="text-emerald-400 hover:text-emerald-300 font-semibold">
                Register Plot
              </button>
            </>
          ) : (
            <>
              Already have a plot registered?{' '}
              <button onClick={() => setIsLogin(true)} className="text-emerald-400 hover:text-emerald-300 font-semibold">
                Log In
              </button>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}

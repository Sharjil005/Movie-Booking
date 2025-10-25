import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginForm from '../../components/auth/LoginForm';
import RegisterForm from '../../components/auth/RegisterForm';
import Icon from '../../components/AppIcon';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    const user = localStorage.getItem('user');
    if (user) {
      navigate('/user-dashboard');
    }
  }, [navigate]);

  const toggleMode = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Branding */}
          <div className="text-center lg:text-left">
            <div className="mb-8">
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mr-4">
                  <Icon name="Film" size={32} color="white" />
                </div>
                <h1 className="text-4xl font-bold text-white">CineBook Pro</h1>
              </div>
              <p className="text-xl text-gray-300 mb-8">
                Your ultimate destination for movie bookings and cinema experiences
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <div className="flex items-center text-gray-300">
                <Icon name="Check" size={20} color="#10B981" className="mr-3" />
                <span>Easy movie booking and seat selection</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Icon name="Check" size={20} color="#10B981" className="mr-3" />
                <span>Real-time showtimes and availability</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Icon name="Check" size={20} color="#10B981" className="mr-3" />
                <span>Personalized movie recommendations</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Icon name="Check" size={20} color="#10B981" className="mr-3" />
                <span>Secure payment and booking management</span>
              </div>
            </div>
          </div>

          {/* Right Side - Auth Form */}
          <div className="flex justify-center">
            {isLogin ? <LoginForm onToggleMode={toggleMode} /> : <RegisterForm onToggleMode={toggleMode} />}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-center text-gray-400 text-sm">
        <p>© 2024 CineBook Pro. All rights reserved.</p>
      </div>
    </div>
  );
};

export default AuthPage;


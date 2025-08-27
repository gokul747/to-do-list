import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LoginForm } from './auth/LoginForm';
import { RegisterForm } from './auth/RegisterForm';
import { ForgotPasswordForm } from './auth/ForgotPasswordForm';

export const AuthWrapper: React.FC = () => {
  const { user } = useAuth();
  const [authView, setAuthView] = useState<'login' | 'register' | 'forgot'>('login');

  if (user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      {authView === 'login' && (
        <LoginForm
          onSwitchToRegister={() => setAuthView('register')}
          onSwitchToForgotPassword={() => setAuthView('forgot')}
        />
      )}
      {authView === 'register' && (
        <RegisterForm onSwitchToLogin={() => setAuthView('login')} />
      )}
      {authView === 'forgot' && (
        <ForgotPasswordForm onSwitchToLogin={() => setAuthView('login')} />
      )}
    </div>
  );
};
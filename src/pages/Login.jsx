import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlaneTakeoff, Mail, Lock, User } from 'lucide-react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import './Login.css';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    
    // Get existing users from localStorage or initialize empty object
    const users = JSON.parse(localStorage.getItem('traveloop_users')) || {};

    if (isLogin) {
      if (!users[email]) {
        setErrorMsg('Account not found. Please sign up first.');
        return;
      }
      if (users[email].password !== password) {
        setErrorMsg('Incorrect password.');
        return;
      }
      // Successful login
      localStorage.setItem('traveloop_current_user', JSON.stringify(users[email]));
      navigate('/dashboard');
    } else {
      if (users[email]) {
        setErrorMsg('Account with this email already exists.');
        return;
      }
      // Save new user
      users[email] = { name, email, password };
      localStorage.setItem('traveloop_users', JSON.stringify(users));
      
      // Auto-login after signup
      localStorage.setItem('traveloop_current_user', JSON.stringify(users[email]));
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container animate-fade-in">
        <div className="login-header">
          <PlaneTakeoff size={48} className="login-logo-icon" />
          <h1>Traveloop</h1>
          <p>Plan your dream journey with ease.</p>
        </div>

        <Card padding="lg" className="login-card">
          <h2 className="text-center mb-6">{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          
          {errorMsg && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md mb-6 text-sm">
              {errorMsg}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <Input 
                id="name" 
                label="Full Name" 
                placeholder="John Doe" 
                icon={User}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}
            <Input 
              id="email" 
              type="email" 
              label="Email Address" 
              placeholder="you@example.com" 
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input 
              id="password" 
              type="password" 
              label="Password" 
              placeholder="••••••••" 
              icon={Lock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
            
            {isLogin && (
              <div className="forgot-password">
                <a href="#">Forgot password?</a>
              </div>
            )}

            <Button type="submit" fullWidth className="mt-4">
              {isLogin ? 'Sign In' : 'Sign Up'}
            </Button>
          </form>

          <div className="login-footer mt-6 text-center">
            <p className="text-sm text-muted">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                type="button" 
                className="toggle-auth-btn"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrorMsg('');
                }}
              >
                {isLogin ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Login;

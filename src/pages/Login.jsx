
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Film, Eye, EyeOff } from 'lucide-react';
import styles from './Login.module.css'; // ✅ Import the CSS module
import { useApp } from '@/context/AppContext';
import { useToast } from '@/hooks/use-toast';

export const Login = () => {
  const navigate = useNavigate();
  const { dispatch } = useApp();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);

  const [activeTab, setActiveTab] = useState('login');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [signupForm, setSignupForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleLogin = (e) => {
    e.preventDefault();

    if (!loginForm.username || !loginForm.password) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    dispatch({ type: 'LOGIN', payload: { username: loginForm.username } });

    toast({
      title: "Welcome back!",
      description: `Logged in as ${loginForm.username}`,
    });

    navigate('/language-selection');
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (!signupForm.username || !signupForm.email || !signupForm.password || !signupForm.confirmPassword) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    if (signupForm.password !== signupForm.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "Passwords do not match",
        variant: "destructive",
      });
      return;
    }

    dispatch({ type: 'LOGIN', payload: { username: signupForm.username } });

    toast({
      title: "Account Created!",
      description: `Welcome to TrustView, ${signupForm.username}!`,
    });

    navigate('/language-selection');
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        {/* Logo Section */}
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <Film className="w-8 h-8 text-white" />
          </div>
          <h1 className={styles.logoTitle}>TrustView</h1>
          <p className={styles.logoSubtitle}>Your trusted movie review platform</p>
        </div>

        {/* Card */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Welcome</h2>
          <p className={styles.cardSubtitle}>Sign in to your account or create a new one</p>

          {/* Tabs */}
          <div className={styles.tabsList}>
            <div
              className={`${styles.tab} ${activeTab === 'login' ? styles.tabActive : ''}`}
              onClick={() => setActiveTab('login')}
            >
              Sign In
            </div>
            <div
              className={`${styles.tab} ${activeTab === 'signup' ? styles.tabActive : ''}`}
              onClick={() => setActiveTab('signup')}
            >
              Sign Up
            </div>
          </div>

          {/* Login Form */}
          {activeTab === 'login' && (
            <form onSubmit={handleLogin} className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Username or Email</label>
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  className={styles.input}
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    className={styles.input}
                    style={{ paddingRight: '2rem' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#9ca3af',
                    }}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className={styles.buttonPrimary}>
                Sign In
              </button>

              <button type="button" className={styles.buttonLink}>
                Forgot your password?
              </button>
            </form>
          )}

          {/* Signup Form */}
          {activeTab === 'signup' && (
            <form onSubmit={handleSignup} className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Username</label>
                <input
                  type="text"
                  placeholder="Choose a username"
                  value={signupForm.username}
                  onChange={(e) => setSignupForm({ ...signupForm, username: e.target.value })}
                  className={styles.input}
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Email</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={signupForm.email}
                  onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                  className={styles.input}
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={signupForm.password}
                  onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                  className={styles.input}
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Confirm Password</label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  value={signupForm.confirmPassword}
                  onChange={(e) => setSignupForm({ ...signupForm, confirmPassword: e.target.value })}
                  className={styles.input}
                />
              </div>

              <button type="submit" className={styles.buttonPrimary}>
                Create Account
              </button>
            </form>
          )}
        </div>

        <p className={styles.footer}>
          By continuing, you agree to TrustView's Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default Login;

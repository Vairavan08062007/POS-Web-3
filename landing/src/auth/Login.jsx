import React, { useState, useEffect } from 'react';
import './Login.css';
import { authService } from '../services/authService';
import EditableText from '../components/common/EditableText';

const KNOWN_KEYS = [
  'title', 'subtitle', 'username_label', 'username_placeholder',
  'password_label', 'password_placeholder', 'login_btn', 'welcome_msg'
];

const Login = ({ onLogin, onSwitchToSignup, onSwitchToForgot, isEditable = false, onContentSave }) => {
  // ========================================
  // STATE MANAGEMENT
  // ========================================
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [content, setContent] = useState({});
  const [loading, setLoading] = useState(true);

  // ========================================
  // FETCH DYNAMIC CONTENT
  // ========================================
  useEffect(() => {
    const loadContent = async () => {
      try {
        // Setup call removed to prevent overwriting DB changes
        // await authService.setup();

        const data = await authService.fetchLoginContent();
        // Backend now returns a simple dictionary {key: value}
        setContent(data);
      } catch (err) {
        console.error("Failed to load content", err);
      } finally {
        setLoading(false);
      }
    };
    loadContent();
  }, []);

  // Helper to get content with fallback
  const getText = (key, fallback) => content[key] || fallback;

  // Handle Save (for CMS)
  const handleSave = (key, value) => {
    setContent(prev => ({ ...prev, [key]: value }));
    if (onContentSave) {
      onContentSave(key, value);
    }
  };

  // ========================================
  // LOGIN HANDLER
  // ========================================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password');
      return;
    }

    try {
      const data = await authService.login(email, password);

      // Store token
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('role', data.role);

      // Pass role to parent to handle redirection/state update
      onLogin(data.role);

    } catch (err) {
      setError(typeof err === 'string' ? err : 'Login failed. Please check your credentials.');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  // ========================================
  // RENDER
  // ========================================
  return (
    <div className="login-wrapper">
      <div className="login-container">
        <div className="login-header">
          <div className="logo-section">
            <div className="logo-icon">📱</div>
            <h1 className="brand-name">BillFlow POS</h1>
          </div>
          <p className="company-name">NPM Tech Solutions</p>
        </div>

        <div className="login-card">
          <h2 className="login-title">
            <EditableText
              initialValue={getText('title', 'Welcome Back')}
              onSave={(val) => handleSave('title', val)}
              isEditable={isEditable}
            />
          </h2>
          <div className="login-subtitle">
            <EditableText
              initialValue={getText('subtitle', 'Sign in to access your dashboard')}
              onSave={(val) => handleSave('subtitle', val)}
              isEditable={isEditable}
              tag="p"
            />
          </div>

          {error && (
            <div className="error-banner">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <label htmlFor="email">
                <EditableText
                  initialValue={getText('username_label', 'Email Address')}
                  onSave={(val) => handleSave('username_label', val)}
                  isEditable={isEditable}
                  tag="span"
                />
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={getText('username_placeholder', 'Enter your email')}
                autoComplete="email"
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">
                <EditableText
                  initialValue={getText('password_label', 'Password')}
                  onSave={(val) => handleSave('password_label', val)}
                  isEditable={isEditable}
                  tag="span"
                />
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={getText('password_placeholder', 'Enter your password')}
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="login-button" disabled={isEditable} onClick={(e) => isEditable && e.preventDefault()}>
              <EditableText
                initialValue={getText('login_btn', 'Sign In')}
                onSave={(val) => handleSave('login_btn', val)}
                isEditable={isEditable}
                tag="span"
              />
            </button>
          </form>

          <div className="demo-credentials">
            <div className="demo-title">
              <EditableText
                initialValue={getText('welcome_msg', 'BillFlow POS')}
                onSave={(val) => handleSave('welcome_msg', val)}
                isEditable={isEditable}
                tag="span"
              />
            </div>
            <div style={{ marginTop: '15px' }}>
              <span className="link-text" onClick={onSwitchToSignup} style={{ cursor: 'pointer', color: '#007bff', marginRight: '15px' }}>Create Account</span>
              <span className="link-text" onClick={onSwitchToForgot} style={{ cursor: 'pointer', color: '#666' }}>Forgot Password?</span>
            </div>
          </div>

          {/* Dynamic Content Section for unknown keys */}
          <div className="dynamic-content">
            {Object.entries(content).map(([key, value]) => {
              if (KNOWN_KEYS.includes(key)) return null;
              return (
                <div key={key} className={`dynamic-item dynamic-${key}`}>
                  {value}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

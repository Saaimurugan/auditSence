import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useAuthStore from '../store/authStore';
import LanguageSelector from './LanguageSelector';
import './Login.css';

function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  
  const [formData, setFormData] = useState({
    organisationName: '',
    authenticationCode: '',
    userId: '',
    password: '',
    rememberMe: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showAuthCode, setShowAuthCode] = useState(false);
  const [organisations, setOrganisations] = useState([]);
  const [loadingOrgs, setLoadingOrgs] = useState(true);

  // Fetch organizations on component mount
  useEffect(() => {
    const fetchOrganisations = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/organisations/public');
        if (response.ok) {
          const data = await response.json();
          setOrganisations(data);
          
          // Auto-populate if only one organization
          if (data.length === 1) {
            setFormData(prev => ({ ...prev, organisationName: data[0].shortName }));
          }
        }
      } catch (error) {
        console.error('Failed to fetch organisations:', error);
      } finally {
        setLoadingOrgs(false);
      }
    };

    fetchOrganisations();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          organisationName: formData.organisationName,
          userId: formData.userId,
          password: formData.password,
          authenticationCode: formData.authenticationCode,
          rememberMe: formData.rememberMe
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Store token in appropriate storage
        const storage = formData.rememberMe ? localStorage : sessionStorage;
        storage.setItem('token', data.token);
        
        // Also store in localStorage for authStore compatibility
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        // Update authStore state
        useAuthStore.setState({
          user: data.user,
          token: data.token,
          isAuthenticated: true
        });

        // Navigate based on first login status
        if (data.user.isFirstLogin) {
          navigate('/first-login');
        } else {
          navigate('/dashboard');
        }
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left-panel">
        <div className="brand-section">
          <div className="logo-container">
            <div className="logo-icon">AS</div>
          </div>
          <h1 className="brand-title">Audit Sense</h1>
          <p className="brand-subtitle">Admin & Exception Management System</p>
        </div>
        
        <div className="features-section">
          <div className="feature-item">
            <div className="feature-icon">🔐</div>
            <div className="feature-text">
              <h3>Secure Access</h3>
              <p>Role-based authentication and authorization</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📊</div>
            <div className="feature-text">
              <h3>Real-time Dashboard</h3>
              <p>Monitor exceptions and audit progress</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🌍</div>
            <div className="feature-text">
              <h3>Multi-language</h3>
              <p>Support for English, Arabic, and French</p>
            </div>
          </div>
        </div>

        <div className="login-footer">
          <p>© 2024 Audit Sense. All rights reserved.</p>
        </div>
      </div>

      <div className="login-right-panel">
        <div className="language-selector-top">
          <LanguageSelector />
        </div>

        <div className="login-form-container">
          <div className="login-form-header">
            <div className="login-logo">
              <div className="logo-icon-small">AS</div>
              <h2>AuditSense.AI</h2>
            </div>
            <p>Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            {error && (
              <div className="error-alert">
                <span className="error-icon">⚠️</span>
                <span>{error}</span>
              </div>
            )}
            
            <div className="input-group">
              <label htmlFor="organisationName">
                <span className="label-icon">🏢</span>
                Organization Name
              </label>
              {loadingOrgs ? (
                <input
                  type="text"
                  placeholder="Loading organizations..."
                  disabled
                />
              ) : organisations.length === 1 ? (
                <input
                  id="organisationName"
                  type="text"
                  value={formData.organisationName}
                  readOnly
                  className="readonly-input"
                />
              ) : organisations.length > 1 ? (
                <select
                  id="organisationName"
                  value={formData.organisationName}
                  onChange={(e) => setFormData({ ...formData, organisationName: e.target.value })}
                  required
                >
                  <option value="">Select organization</option>
                  {organisations.map(org => (
                    <option key={org.id} value={org.shortName}>
                      {org.shortName}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id="organisationName"
                  type="text"
                  value={formData.organisationName}
                  onChange={(e) => setFormData({ ...formData, organisationName: e.target.value })}
                  placeholder="Enter organization name"
                  required
                  autoComplete="organization"
                />
              )}
            </div>
            
            <div className="input-group">
              <label htmlFor="userId">
                <span className="label-icon">👤</span>
                User ID
              </label>
              <input
                id="userId"
                type="text"
                value={formData.userId}
                onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                placeholder="Enter your user ID"
                required
                autoComplete="username"
              />
              <small className="input-hint">Case sensitive</small>
            </div>
            
            <div className="input-group">
              <label htmlFor="password">
                <span className="label-icon">🔒</span>
                Password
              </label>
              <div className="password-input-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex="-1"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              <div className="forgot-password-link">
                <a href="#forgot-password" className="forgot-link">Forgot User ID?</a>
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="authenticationCode">
                <span className="label-icon">🔑</span>
                Authenticator Code (MFA)
              </label>
              <div className="password-input-wrapper">
                <input
                  id="authenticationCode"
                  type={showAuthCode ? 'text' : 'password'}
                  value={formData.authenticationCode}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
                    setFormData({ ...formData, authenticationCode: value });
                  }}
                  placeholder="Enter 6-digit code"
                  required
                  autoComplete="off"
                  maxLength="6"
                  pattern="\d{6}"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowAuthCode(!showAuthCode)}
                  tabIndex="-1"
                  aria-label="Toggle code visibility"
                >
                  {showAuthCode ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              <div className="forgot-password-link">
                <a href="#forgot-password" className="forgot-link">Forgot Password?</a>
              </div>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input 
                  type="checkbox"
                  checked={formData.rememberMe}
                  onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
                />
                <span>Remember me</span>
              </label>
            </div>
            
            <button type="submit" disabled={loading} className="login-button">
              {loading ? (
                <>
                  <span className="spinner-small"></span>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign in</span>
                  <span className="arrow">→</span>
                </>
              )}
            </button>
          </form>

          <div className="login-help">
            <p>Need help? Contact Support</p>
            <p className="support-contact">info@auditsense.com | +971 333 666 999</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

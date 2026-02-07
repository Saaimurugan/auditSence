import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import useAuthStore from '../store/authStore';
import './FirstLogin.css';

function FirstLogin() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const updateFirstLogin = useAuthStore((state) => state.updateFirstLogin);
  
  const [formData, setFormData] = useState({
    newUserId: '',
    newUsername: '',
    newPassword: '',
    confirmPassword: '',
    isAdmin: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (password.length < minLength) {
      return 'Password must be at least 8 characters long';
    }
    if (!hasUpperCase || !hasLowerCase) {
      return 'Password must contain both uppercase and lowercase letters';
    }
    if (!hasNumbers) {
      return 'Password must contain at least one number';
    }
    if (!hasSpecialChar) {
      return 'Password must contain at least one special character';
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validate admin selection for first-time user
    if (!formData.isAdmin) {
      setError('First-time user must be an admin. Please select admin status.');
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const passwordError = validatePassword(formData.newPassword);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/auth/first-login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          newUserId: formData.newUserId,
          newUsername: formData.newUsername,
          newPassword: formData.newPassword,
          isAdmin: formData.isAdmin
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Update token in storage
        const storage = localStorage.getItem('token') ? localStorage : sessionStorage;
        storage.setItem('token', data.token);
        
        // Also update localStorage for authStore compatibility
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        // Update authStore state
        useAuthStore.setState({
          user: data.user,
          token: data.token,
          isAuthenticated: true
        });
        
        navigate('/dashboard');
      } else {
        setError(data.error || 'Failed to update credentials');
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="first-login-container">
      <div className="first-login-card">
        <div className="first-login-header">
          <div className="warning-icon">⚠️</div>
          <h2>First Time Login - Profile Setup Required</h2>
          <p>Please update your credentials and complete your profile</p>
          <div className="info-box">
            <strong>Important:</strong> The temporary credentials provided by ADS are for one-time use only. 
            You must create new credentials and select admin status to continue.
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="first-login-form">
          {error && (
            <div className="error-alert">
              <span className="error-icon">⚠️</span>
              <span>{error}</span>
            </div>
          )}
          
          <div className="form-group">
            <label htmlFor="newUserId">
              <span className="label-icon">👤</span>
              New User ID
            </label>
            <input
              id="newUserId"
              type="text"
              value={formData.newUserId}
              onChange={(e) => setFormData({ ...formData, newUserId: e.target.value })}
              placeholder="Create your new user ID"
              required
              autoComplete="off"
            />
            <small className="field-hint">Case sensitive, unique identifier</small>
          </div>
          
          <div className="form-group">
            <label htmlFor="newUsername">
              <span className="label-icon">✏️</span>
              Username
            </label>
            <input
              id="newUsername"
              type="text"
              value={formData.newUsername}
              onChange={(e) => setFormData({ ...formData, newUsername: e.target.value })}
              placeholder="Enter your display name"
              required
              autoComplete="off"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="newPassword">
              <span className="label-icon">🔒</span>
              New Password
            </label>
            <div className="password-input-wrapper">
              <input
                id="newPassword"
                type={showPassword ? 'text' : 'password'}
                value={formData.newPassword}
                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                placeholder="Create a strong password"
                required
                autoComplete="new-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            <small className="field-hint">
              Min 8 characters, include uppercase, lowercase, number, and special character
            </small>
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">
              <span className="label-icon">🔒</span>
              Confirm Password
            </label>
            <div className="password-input-wrapper">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="Re-enter your password"
                required
                autoComplete="new-password"
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                tabIndex="-1"
              >
                {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <div className="form-group admin-selection">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={formData.isAdmin}
                onChange={(e) => setFormData({ ...formData, isAdmin: e.target.checked })}
              />
              <span className="checkbox-text">
                <strong>I am an Administrator</strong>
                <small>Required for first-time user creation</small>
              </span>
            </label>
            {!formData.isAdmin && (
              <div className="admin-warning">
                ⚠️ Admin status must be selected for first-time user
              </div>
            )}
          </div>
          
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? (
              <>
                <span className="spinner-small"></span>
                <span>Updating...</span>
              </>
            ) : (
              <>
                <span>Complete Setup</span>
                <span className="arrow">→</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default FirstLogin;

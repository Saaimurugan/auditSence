import { useNavigate, useLocation } from 'react-router-dom';
import './ComingSoon.css';

function ComingSoon({ title, description }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Extract page name from path
  const pageName = title || location.pathname.split('/').pop().replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="coming-soon-container">
      <div className="coming-soon-content">
        <div className="coming-soon-icon">🚧</div>
        <h1 className="coming-soon-title">{pageName}</h1>
        <p className="coming-soon-description">
          {description || 'This feature is currently under development and will be available soon.'}
        </p>
        <div className="coming-soon-info">
          <div className="info-card">
            <span className="info-icon">📋</span>
            <div className="info-text">
              <strong>Status</strong>
              <span>In Development</span>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon">🎯</span>
            <div className="info-text">
              <strong>Priority</strong>
              <span>High</span>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon">📅</span>
            <div className="info-text">
              <strong>Expected</strong>
              <span>Coming Soon</span>
            </div>
          </div>
        </div>
        <button 
          className="btn-back-home"
          onClick={() => navigate('/dashboard')}
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default ComingSoon;

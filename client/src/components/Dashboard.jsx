import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import useAuthStore from '../store/authStore';
import './Dashboard.css';

function Dashboard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const [metrics, setMetrics] = useState({
    assigned: 0,
    inProcess: 0,
    closedByAuditee: 0,
    closedByAuditor: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      const response = await axios.get('/api/exceptions/dashboard');
      setMetrics(response.data);
    } catch (error) {
      console.error('Failed to fetch metrics:', error);
    } finally {
      setLoading(false);
    }
  };

  const metricCards = [
    {
      title: t('dashboard.assigned'),
      value: metrics.assigned,
      icon: '📋',
      color: '#2196f3',
      bgColor: '#e3f2fd'
    },
    {
      title: t('dashboard.inProcess'),
      value: metrics.inProcess,
      icon: '⚙️',
      color: '#ff9800',
      bgColor: '#fff3e0'
    },
    {
      title: t('dashboard.closedByAuditee'),
      value: metrics.closedByAuditee,
      icon: '✅',
      color: '#4caf50',
      bgColor: '#e8f5e9'
    },
    {
      title: t('dashboard.closedByAuditor'),
      value: metrics.closedByAuditor,
      icon: '🔒',
      color: '#9c27b0',
      bgColor: '#f3e5f5'
    }
  ];

  const quickActions = [
    {
      title: 'Create Exception',
      icon: '➕',
      color: '#1976d2',
      action: () => navigate('/exceptions/create')
    },
    {
      title: 'View All Exceptions',
      icon: '📊',
      color: '#388e3c',
      action: () => navigate('/exceptions')
    },
    {
      title: 'Manage Organisations',
      icon: '🏢',
      color: '#f57c00',
      action: () => navigate('/organisations')
    },
    {
      title: 'User Management',
      icon: '👥',
      color: '#7b1fa2',
      action: () => navigate('/users')
    }
  ];

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>{t('dashboard.welcome')}, {user?.username}!</h1>
          <p className="subtitle">Here's your exception management overview</p>
        </div>
        <div className="user-badge">
          <div className="user-avatar">{user?.username?.charAt(0)}</div>
          <div className="user-info">
            <div className="user-name">{user?.username}</div>
            <div className="user-role">{user?.Persona?.name || 'User'}</div>
          </div>
        </div>
      </div>
      
      <div className="metrics-grid">
        {metricCards.map((card, index) => (
          <div 
            key={index} 
            className="metric-card"
            style={{ borderLeftColor: card.color }}
          >
            <div className="metric-icon" style={{ backgroundColor: card.bgColor }}>
              <span style={{ color: card.color }}>{card.icon}</span>
            </div>
            <div className="metric-content">
              <h3>{card.title}</h3>
              <div className="metric-value" style={{ color: card.color }}>
                {card.value}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="quick-actions-section">
        <h2>Quick Actions</h2>
        <div className="quick-actions-grid">
          {quickActions.map((action, index) => (
            <button
              key={index}
              className="quick-action-card"
              onClick={action.action}
              style={{ borderTopColor: action.color }}
            >
              <div className="action-icon" style={{ color: action.color }}>
                {action.icon}
              </div>
              <div className="action-title">{action.title}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="dashboard-footer">
        <div className="info-card">
          <h3>📈 System Status</h3>
          <p>All systems operational</p>
          <span className="status-indicator">●</span>
        </div>
        <div className="info-card">
          <h3>🔔 Notifications</h3>
          <p>No new notifications</p>
        </div>
        <div className="info-card">
          <h3>📅 Today's Date</h3>
          <p>{new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

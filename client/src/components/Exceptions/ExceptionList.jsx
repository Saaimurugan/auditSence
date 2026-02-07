import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ExceptionList.css';

function ExceptionList() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [exceptions, setExceptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    search: ''
  });

  const statusOptions = [
    { id: 1, name: 'In Progress', color: '#ff9800' },
    { id: 2, name: 'Closed by Auditee', color: '#4caf50' },
    { id: 3, name: 'On Hold', color: '#f44336' },
    { id: 4, name: 'Higher Approval Required', color: '#9c27b0' },
    { id: 5, name: 'Closed by Auditor', color: '#2196f3' }
  ];

  useEffect(() => {
    fetchExceptions();
  }, [filters]);

  const fetchExceptions = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.search) params.append('search', filters.search);
      
      const response = await axios.get(`/api/exceptions?${params}`);
      setExceptions(response.data);
    } catch (error) {
      console.error('Failed to fetch exceptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (statusId) => {
    const status = statusOptions.find(s => s.id === statusId);
    return status?.color || '#757575';
  };

  const getStatusName = (statusId) => {
    const status = statusOptions.find(s => s.id === statusId);
    return status?.name || 'Unknown';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) return <div className="loading">{t('common.loading')}</div>;

  return (
    <div className="exception-list">
      <div className="page-header">
        <h1>{t('exception.title')}</h1>
        <button 
          className="btn-primary"
          onClick={() => navigate('/exceptions/create')}
        >
          {t('exception.create')}
        </button>
      </div>

      <div className="filters-bar">
        <div className="search-box">
          <input
            type="text"
            placeholder={t('common.search') + ' Exception ID...'}
            value={filters.search}
            onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
          />
        </div>

        <div className="filter-group">
          <label>{t('exception.status')}:</label>
          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
          >
            <option value="">All Status</option>
            {statusOptions.map(status => (
              <option key={status.id} value={status.id}>{status.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="exception-table-container">
        <table className="exception-table">
          <thead>
            <tr>
              <th>{t('exception.exceptionId')}</th>
              <th>{t('exception.status')}</th>
              <th>{t('exception.classification')}</th>
              <th>{t('exception.riskLevel')}</th>
              <th>{t('exception.assignedTo')}</th>
              <th>{t('exception.dueDate')}</th>
              <th>Created By</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {exceptions.map(exception => (
              <tr key={exception.id}>
                <td>
                  <span className="exception-id">{exception.exceptionId}</span>
                </td>
                <td>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(exception.statusId) }}
                  >
                    {getStatusName(exception.statusId)}
                  </span>
                </td>
                <td>Classification {exception.classificationId}</td>
                <td>
                  <span className={`risk-badge risk-${exception.riskLevelId}`}>
                    {exception.riskLevelId === 1 ? 'High' : exception.riskLevelId === 2 ? 'Medium' : 'Low'}
                  </span>
                </td>
                <td>{exception.AssignedTo?.username || 'N/A'}</td>
                <td>{formatDate(exception.responseDueDate)}</td>
                <td>{exception.CreatedBy?.username || 'N/A'}</td>
                <td>
                  <button 
                    className="btn-icon"
                    onClick={() => navigate(`/exceptions/${exception.id}`)}
                    title="View Details"
                  >
                    👁️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {exceptions.length === 0 && (
          <div className="no-data">
            <p>{t('common.noData')}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExceptionList;

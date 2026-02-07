import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import useAuthStore from '../../store/authStore';
import './ExceptionForm.css';

function ExceptionForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({
    statusId: 1,
    classificationId: 1,
    riskLevelId: 2,
    assignedToId: '',
    responseDueDate: '',
    exceptionData: '',
    auditorNotes: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const statusOptions = [
    { id: 1, name: 'In Progress' },
    { id: 2, name: 'Closed by Auditee' },
    { id: 3, name: 'On Hold' },
    { id: 4, name: 'Higher Approval Required' }
  ];

  const classificationOptions = [
    { id: 1, name: 'Duplicate Transaction' },
    { id: 2, name: 'Excess Payment' },
    { id: 3, name: 'Credit Limit Exceeded' },
    { id: 4, name: 'Write-Off Dispute' }
  ];

  const riskLevelOptions = [
    { id: 1, name: 'High', color: '#f44336' },
    { id: 2, name: 'Medium', color: '#ff9800' },
    { id: 3, name: 'Low', color: '#4caf50' }
  ];

  useEffect(() => {
    // Set default due date to 3 working days from now
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 3);
    setFormData(prev => ({
      ...prev,
      responseDueDate: dueDate.toISOString().split('T')[0]
    }));

    // Fetch users for assignment (in real app, this would be filtered)
    // For now, we'll just set a placeholder
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axios.post('/api/exceptions', {
        ...formData,
        organisationId: user.organisationId
      });
      navigate('/exceptions');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create exception');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="exception-form-container">
      <div className="form-header">
        <h1>{t('exception.create')}</h1>
      </div>

      <form onSubmit={handleSubmit} className="exception-form">
        {error && <div className="error-message">{error}</div>}

        <div className="form-section">
          <h3>Exception Details</h3>
          
          <div className="form-row">
            <div className="form-group">
              <label>{t('exception.status')} *</label>
              <select
                name="statusId"
                value={formData.statusId}
                onChange={handleChange}
                required
              >
                {statusOptions.map(status => (
                  <option key={status.id} value={status.id}>{status.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>{t('exception.classification')} *</label>
              <select
                name="classificationId"
                value={formData.classificationId}
                onChange={handleChange}
                required
              >
                {classificationOptions.map(classification => (
                  <option key={classification.id} value={classification.id}>
                    {classification.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>{t('exception.riskLevel')} *</label>
              <select
                name="riskLevelId"
                value={formData.riskLevelId}
                onChange={handleChange}
                required
                className="risk-select"
              >
                {riskLevelOptions.map(risk => (
                  <option key={risk.id} value={risk.id}>
                    {risk.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{t('exception.assignedTo')} *</label>
              <input
                type="number"
                name="assignedToId"
                value={formData.assignedToId}
                onChange={handleChange}
                required
                placeholder="User ID"
              />
              <small>Enter the User ID to assign this exception</small>
            </div>

            <div className="form-group">
              <label>{t('exception.dueDate')} *</label>
              <input
                type="date"
                name="responseDueDate"
                value={formData.responseDueDate}
                onChange={handleChange}
                required
              />
              <small>Default: 3 working days from today</small>
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>{t('exception.data')}</h3>
          <div className="form-group">
            <label>Exception Data / Record Details</label>
            <textarea
              name="exceptionData"
              value={formData.exceptionData}
              onChange={handleChange}
              rows={6}
              placeholder="Enter exception data, transaction details, or paste record information..."
            />
          </div>
        </div>

        <div className="form-section">
          <h3>{t('exception.notes')}</h3>
          <div className="form-group">
            <label>Auditor Notes</label>
            <textarea
              name="auditorNotes"
              value={formData.auditorNotes}
              onChange={handleChange}
              rows={4}
              placeholder="Add your notes, observations, or comments..."
            />
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            className="btn-secondary"
            onClick={() => navigate('/exceptions')}
          >
            {t('common.cancel')}
          </button>
          <button 
            type="submit" 
            className="btn-primary"
            disabled={loading}
          >
            {loading ? t('common.loading') : t('common.save')}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ExceptionForm;

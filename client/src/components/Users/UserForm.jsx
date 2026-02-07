import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './UserForm.css';

function UserForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    userId: '',
    username: '',
    email: '',
    mobile: '',
    whatsappEnabled: false,
    designation: '',
    personaId: '',
    reportingManagerId: '',
    organisationId: '',
    locationId: '',
    isActive: true,
    requiresPasswordChange: true
  });

  const [personas, setPersonas] = useState([]);
  const [managers, setManagers] = useState([]);
  const [organisations, setOrganisations] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPersonas();
    fetchManagers();
    fetchOrganisations();
    if (isEditMode) {
      fetchUser();
    }
  }, [id]);

  const fetchUser = async () => {
    try {
      const response = await fetch(`/api/users/${id}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setFormData(data);
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  };

  const fetchPersonas = async () => {
    try {
      const response = await fetch('/api/personas', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setPersonas(data.filter(p => p.isActive));
    } catch (error) {
      console.error('Error fetching personas:', error);
    }
  };

  const fetchManagers = async () => {
    try {
      const response = await fetch('/api/users', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setManagers(data.filter(u => u.isActive));
    } catch (error) {
      console.error('Error fetching managers:', error);
    }
  };

  const fetchOrganisations = async () => {
    try {
      const response = await fetch('/api/organisations', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setOrganisations(data);
    } catch (error) {
      console.error('Error fetching organisations:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.userId.trim()) {
      newErrors.userId = 'User ID is required';
    }
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.personaId) {
      newErrors.personaId = 'Persona is required';
    }
    if (!formData.organisationId) {
      newErrors.organisationId = 'Organisation is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      const url = isEditMode ? `/api/users/${id}` : '/api/users';
      const method = isEditMode ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        navigate('/users');
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to save user');
      }
    } catch (error) {
      console.error('Error saving user:', error);
      alert('Failed to save user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-form-container">
      <div className="form-header-sticky">
        <div className="form-header-content">
          <button 
            className="btn-back"
            onClick={() => navigate('/users')}
          >
            ← Back
          </button>
          <h1 className="form-title">
            {isEditMode ? 'Edit User' : 'Create New User'}
          </h1>
          <div className="form-actions">
            <button 
              type="submit"
              className="btn-save"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save User'}
            </button>
          </div>
        </div>
      </div>

      <div className="form-content">
        <form onSubmit={handleSubmit}>
          {/* Basic Information */}
          <div className="form-card">
            <div className="card-header-gradient">
              <h2 className="card-title">Basic Information</h2>
            </div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">User ID / Employee ID</label>
                  <input
                    type="text"
                    name="userId"
                    value={formData.userId}
                    onChange={handleChange}
                    className={`form-input ${errors.userId ? 'error' : ''}`}
                    placeholder="e.g., EMP001"
                    disabled={isEditMode}
                  />
                  {errors.userId && <span className="error-message">{errors.userId}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label required">Full Name</label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className={`form-input ${errors.username ? 'error' : ''}`}
                    placeholder="Enter full name"
                  />
                  {errors.username && <span className="error-message">{errors.username}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Designation</label>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="e.g., Senior Auditor"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label required">Persona / Role</label>
                  <select
                    name="personaId"
                    value={formData.personaId}
                    onChange={handleChange}
                    className={`form-input ${errors.personaId ? 'error' : ''}`}
                  >
                    <option value="">Select Persona</option>
                    {personas.map(persona => (
                      <option key={persona.id} value={persona.id}>
                        {persona.name}
                      </option>
                    ))}
                  </select>
                  {errors.personaId && <span className="error-message">{errors.personaId}</span>}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="form-card">
            <div className="card-header-gradient">
              <h2 className="card-title">Contact Information</h2>
            </div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    placeholder="user@example.com"
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                  <span className="field-hint">Login credentials will be sent to this email</span>
                </div>

                <div className="form-group">
                  <label className="form-label">Mobile Number</label>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="+1234567890"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="whatsappEnabled"
                      checked={formData.whatsappEnabled}
                      onChange={handleChange}
                      className="form-checkbox"
                    />
                    <span className="checkbox-text">
                      <strong>Enable WhatsApp Notifications</strong>
                      <small>Send notifications to this mobile number via WhatsApp</small>
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Organization & Reporting */}
          <div className="form-card">
            <div className="card-header-gradient">
              <h2 className="card-title">Organization & Reporting</h2>
            </div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label required">Organisation</label>
                  <select
                    name="organisationId"
                    value={formData.organisationId}
                    onChange={handleChange}
                    className={`form-input ${errors.organisationId ? 'error' : ''}`}
                  >
                    <option value="">Select Organisation</option>
                    {organisations.map(org => (
                      <option key={org.id} value={org.id}>
                        {org.shortName}
                      </option>
                    ))}
                  </select>
                  {errors.organisationId && <span className="error-message">{errors.organisationId}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Reporting Manager</label>
                  <select
                    name="reportingManagerId"
                    value={formData.reportingManagerId}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="">Select Manager</option>
                    {managers.filter(m => m.id !== parseInt(id)).map(manager => (
                      <option key={manager.id} value={manager.id}>
                        {manager.username} ({manager.userId})
                      </option>
                    ))}
                  </select>
                  <span className="field-hint">Leave empty for CEO/Top level</span>
                </div>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="form-card">
            <div className="card-header-gradient">
              <h2 className="card-title">Account Settings</h2>
            </div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleChange}
                      className="form-checkbox"
                    />
                    <span className="checkbox-text">
                      <strong>Active User</strong>
                      <small>User can login and access the system</small>
                    </span>
                  </label>
                </div>

                {!isEditMode && (
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="requiresPasswordChange"
                        checked={formData.requiresPasswordChange}
                        onChange={handleChange}
                        className="form-checkbox"
                      />
                      <span className="checkbox-text">
                        <strong>Require Password Change on First Login</strong>
                        <small>User must change password after first login</small>
                      </span>
                    </label>
                  </div>
                )}
              </div>

              {!isEditMode && (
                <div className="info-box">
                  <div className="info-icon">ℹ️</div>
                  <div className="info-content">
                    <strong>Auto-generated Credentials</strong>
                    <p>A temporary password will be generated and sent to the user's email address. The user will be required to change it on first login.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UserForm;

import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './PersonaForm.css';

function PersonaForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    requiresLicense: false,
    isActive: true
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      fetchPersona();
    }
  }, [id]);

  const fetchPersona = async () => {
    try {
      const response = await fetch(`/api/personas/${id}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setFormData(data);
    } catch (error) {
      console.error('Error fetching persona:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Persona name is required';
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
      const url = isEditMode ? `/api/personas/${id}` : '/api/personas';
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
        navigate('/users/personas');
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to save persona');
      }
    } catch (error) {
      console.error('Error saving persona:', error);
      alert('Failed to save persona');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="persona-form-container">
      <div className="form-header-sticky">
        <div className="form-header-content">
          <button 
            className="btn-back"
            onClick={() => navigate('/users/personas')}
          >
            ← Back
          </button>
          <h1 className="form-title">
            {isEditMode ? 'Edit Persona' : 'Add New Persona'}
          </h1>
          <div className="form-actions">
            <button 
              type="submit"
              className="btn-save"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Persona'}
            </button>
          </div>
        </div>
      </div>

      <div className="form-content">
        <form onSubmit={handleSubmit}>
          <div className="form-card">
            <div className="card-header-gradient">
              <h2 className="card-title">Basic Information</h2>
            </div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group full-width">
                  <label className="form-label required">
                    Persona Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'error' : ''}`}
                    placeholder="e.g., Auditor, Auditee, Manager"
                    maxLength={50}
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                  <span className="field-hint">Maximum 50 characters</span>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group full-width">
                  <label className="form-label">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="form-textarea"
                    placeholder="Describe the role and responsibilities..."
                    rows={4}
                    maxLength={200}
                  />
                  <span className="field-hint">Maximum 200 characters</span>
                </div>
              </div>
            </div>
          </div>

          <div className="form-card">
            <div className="card-header-gradient">
              <h2 className="card-title">Settings</h2>
            </div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="requiresLicense"
                      checked={formData.requiresLicense}
                      onChange={handleChange}
                      className="form-checkbox"
                    />
                    <span className="checkbox-text">
                      <strong>Requires License</strong>
                      <small>This persona requires a paid license</small>
                    </span>
                  </label>
                </div>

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
                      <strong>Active</strong>
                      <small>Persona is available for assignment</small>
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PersonaForm;

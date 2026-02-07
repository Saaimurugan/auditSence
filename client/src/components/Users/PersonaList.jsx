import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './PersonaList.css';

function PersonaList() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [personas, setPersonas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPersonas();
  }, []);

  const fetchPersonas = async () => {
    try {
      const response = await fetch('/api/personas', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setPersonas(data);
    } catch (error) {
      console.error('Error fetching personas:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPersonas = personas.filter(persona =>
    persona.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    persona.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="persona-list-container">
      <div className="persona-list-header">
        <div className="header-left">
          <h1 className="page-title-main">User Persona Master</h1>
          <p className="page-subtitle">Manage user roles and personas</p>
        </div>
        <button 
          className="btn-primary-gradient"
          onClick={() => navigate('/users/personas/create')}
        >
          <span className="btn-icon">➕</span>
          Add Persona
        </button>
      </div>

      <div className="persona-filters">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search personas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading personas...</div>
      ) : (
        <div className="persona-grid">
          {filteredPersonas.map((persona) => (
            <div key={persona.id} className="persona-card">
              <div className="persona-card-header">
                <div className="persona-icon">
                  {persona.name.charAt(0)}
                </div>
                <div className="persona-info">
                  <h3 className="persona-name">{persona.name}</h3>
                  <span className={`persona-badge ${persona.requiresLicense ? 'licensed' : 'standard'}`}>
                    {persona.requiresLicense ? '🔐 Licensed' : '👤 Standard'}
                  </span>
                </div>
              </div>
              
              {persona.description && (
                <p className="persona-description">{persona.description}</p>
              )}
              
              <div className="persona-stats">
                <div className="stat-item">
                  <span className="stat-label">Users</span>
                  <span className="stat-value">{persona.userCount || 0}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Status</span>
                  <span className={`status-badge ${persona.isActive ? 'active' : 'inactive'}`}>
                    {persona.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>

              <div className="persona-actions">
                <button 
                  className="btn-action-edit"
                  onClick={() => navigate(`/users/personas/edit/${persona.id}`)}
                >
                  ✏️ Edit
                </button>
                <button 
                  className="btn-action-view"
                  onClick={() => navigate(`/users/personas/${persona.id}`)}
                >
                  👁️ View
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredPersonas.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h3>No personas found</h3>
          <p>Create your first persona to get started</p>
          <button 
            className="btn-primary-gradient"
            onClick={() => navigate('/users/personas/create')}
          >
            Add Persona
          </button>
        </div>
      )}
    </div>
  );
}

export default PersonaList;

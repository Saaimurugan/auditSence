import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './UserList.css';

function UserList() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPersona, setFilterPersona] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [personas, setPersonas] = useState([]);

  useEffect(() => {
    fetchUsers();
    fetchPersonas();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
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
      setPersonas(data);
    } catch (error) {
      console.error('Error fetching personas:', error);
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPersona = filterPersona === 'all' || user.personaId === parseInt(filterPersona);
    const matchesStatus = filterStatus === 'all' || 
      (filterStatus === 'active' && user.isActive) ||
      (filterStatus === 'inactive' && !user.isActive);
    
    return matchesSearch && matchesPersona && matchesStatus;
  });

  return (
    <div className="user-list-container">
      <div className="user-list-header">
        <div className="header-left">
          <h1 className="page-title-main">User Management</h1>
          <p className="page-subtitle">Manage system users and their access</p>
        </div>
        <button 
          className="btn-primary-gradient"
          onClick={() => navigate('/users/create')}
        >
          <span className="btn-icon">➕</span>
          Add User
        </button>
      </div>

      <div className="user-filters">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by name, user ID, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-group">
          <select
            value={filterPersona}
            onChange={(e) => setFilterPersona(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Personas</option>
            {personas.map(persona => (
              <option key={persona.id} value={persona.id}>
                {persona.name}
              </option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading users...</div>
      ) : (
        <div className="user-table-container">
          <table className="user-table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Persona</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Reporting To</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="user-id-cell">
                      <div className="user-avatar-small">
                        {user.username.charAt(0)}
                      </div>
                      <span className="user-id-text">{user.userId}</span>
                    </div>
                  </td>
                  <td>
                    <div className="user-name-cell">
                      <strong>{user.username}</strong>
                      {user.designation && (
                        <small>{user.designation}</small>
                      )}
                    </div>
                  </td>
                  <td>
                    <span className="persona-badge-small">
                      {user.Persona?.name || 'N/A'}
                    </span>
                  </td>
                  <td>{user.email || '-'}</td>
                  <td>{user.mobile || '-'}</td>
                  <td>{user.ReportingManager?.username || '-'}</td>
                  <td>
                    <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-action-icon"
                        onClick={() => navigate(`/users/edit/${user.id}`)}
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        className="btn-action-icon"
                        onClick={() => navigate(`/users/authorize/${user.id}`)}
                        title="Authorize"
                      >
                        🔐
                      </button>
                      <button
                        className="btn-action-icon"
                        onClick={() => navigate(`/users/${user.id}`)}
                        title="View"
                      >
                        👁️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && filteredUsers.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No users found</h3>
          <p>Create your first user to get started</p>
          <button 
            className="btn-primary-gradient"
            onClick={() => navigate('/users/create')}
          >
            Add User
          </button>
        </div>
      )}
    </div>
  );
}

export default UserList;

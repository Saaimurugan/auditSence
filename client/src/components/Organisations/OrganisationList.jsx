import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './OrganisationList.css';

function OrganisationList() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [organisations, setOrganisations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrganisations();
  }, []);

  const fetchOrganisations = async () => {
    try {
      const response = await axios.get('/api/organisations');
      setOrganisations(response.data);
    } catch (error) {
      console.error('Failed to fetch organisations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">{t('common.loading')}</div>;

  return (
    <div className="organisation-list">
      <div className="page-header">
        <h1>{t('organisation.title')}</h1>
        <button 
          className="btn-primary"
          onClick={() => navigate('/organisations/create')}
        >
          {t('organisation.create')}
        </button>
      </div>

      <div className="org-grid">
        {organisations.map(org => (
          <div key={org.id} className="org-card">
            <div className="org-card-header">
              {org.logoUrl && <img src={org.logoUrl} alt={org.shortName} />}
              <h3>{org.shortName}</h3>
            </div>
            <div className="org-card-body">
              <p><strong>{t('organisation.orgCode')}:</strong> {org.orgCode}</p>
              <p><strong>{t('organisation.fullName')}:</strong> {org.fullName}</p>
              <p><strong>{t('organisation.country')}:</strong> {org.country}</p>
              <p><strong>{t('organisation.city')}:</strong> {org.city}</p>
              <p><strong>{t('organisation.currency')}:</strong> {org.transactionCurrency}</p>
            </div>
            <div className="org-card-actions">
              <button 
                className="btn-secondary"
                onClick={() => navigate(`/organisations/${org.id}`)}
              >
                {t('common.view')}
              </button>
              <button 
                className="btn-secondary"
                onClick={() => navigate(`/organisations/${org.id}/levels`)}
              >
                {t('organisation.structureLevels')}
              </button>
            </div>
          </div>
        ))}
      </div>

      {organisations.length === 0 && (
        <div className="no-data">
          <p>{t('common.noData')}</p>
          <button 
            className="btn-primary"
            onClick={() => navigate('/organisations/create')}
          >
            {t('organisation.create')}
          </button>
        </div>
      )}
    </div>
  );
}

export default OrganisationList;

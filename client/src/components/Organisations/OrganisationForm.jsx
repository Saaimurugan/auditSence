import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './OrganisationForm.css';

function OrganisationForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    orgCode: '',
    shortName: '',
    fullName: '',
    address1: '',
    address2: '',
    country: '',
    state: '',
    city: '',
    zipCode: '',
    phone: '',
    fax: '',
    email: '',
    website: '',
    transactionCurrency: 'USD',
    reportingCurrency: '',
    primaryLanguage: 'en',
    secondaryLanguage: '',
    financialYearStart: '01-Jan',
    financialYearEnd: '31-Dec',
    taxId: '',
    registrationNumber: '',
    industry: '',
    organizationType: '',
    workingDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const countries = ['USA', 'UK', 'UAE', 'India', 'Canada', 'Australia', 'France', 'Germany', 'Saudi Arabia', 'Qatar'];
  const currencies = ['USD', 'EUR', 'GBP', 'AED', 'INR', 'CAD', 'AUD', 'SAR', 'QAR'];
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'ar', name: 'Arabic' },
    { code: 'fr', name: 'French' }
  ];
  const industries = ['Banking', 'Insurance', 'Manufacturing', 'Retail', 'Healthcare', 'Technology', 'Government', 'Other'];
  const orgTypes = ['Public Limited', 'Private Limited', 'Partnership', 'Sole Proprietorship', 'Government', 'Non-Profit'];
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleWorkingDayToggle = (day) => {
    setFormData(prev => ({
      ...prev,
      workingDays: prev.workingDays.includes(day)
        ? prev.workingDays.filter(d => d !== day)
        : [...prev.workingDays, day]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await axios.post('/api/organisations', formData);
      navigate('/organisations');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create organisation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="organisation-form-page">
      <div className="form-page-header">
        <div className="header-left">
          <button className="back-button" onClick={() => navigate('/organisations')}>
            ← Back
          </button>
          <h1>Add Organization</h1>
        </div>
        <div className="header-actions">
          <button 
            type="submit" 
            form="org-form"
            className="btn-save"
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      <form id="org-form" onSubmit={handleSubmit} className="organisation-form-content">
        {error && (
          <div className="error-banner">
            <span className="error-icon">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <div className="form-card">
          <div className="card-header">
            <h3>Basic Information</h3>
          </div>
          <div className="card-body">
            <div className="form-grid-3">
              <div className="form-field">
                <label>Organization Code <span className="required">*</span></label>
                <input
                  type="text"
                  name="orgCode"
                  value={formData.orgCode}
                  onChange={handleChange}
                  placeholder="Enter organization code"
                  required
                  maxLength={20}
                />
              </div>

              <div className="form-field">
                <label>Short Name <span className="required">*</span></label>
                <input
                  type="text"
                  name="shortName"
                  value={formData.shortName}
                  onChange={handleChange}
                  placeholder="Enter short name"
                  required
                  maxLength={50}
                />
              </div>

              <div className="form-field">
                <label>Full Name <span className="required">*</span></label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                  maxLength={50}
                />
              </div>

              <div className="form-field">
                <label>Organization Type</label>
                <select
                  name="organizationType"
                  value={formData.organizationType}
                  onChange={handleChange}
                >
                  <option value="">Select Type</option>
                  {orgTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Industry</label>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                >
                  <option value="">Select Industry</option>
                  {industries.map(ind => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Tax ID / VAT Number</label>
                <input
                  type="text"
                  name="taxId"
                  value={formData.taxId}
                  onChange={handleChange}
                  placeholder="Enter tax ID"
                  maxLength={50}
                />
              </div>

              <div className="form-field">
                <label>Registration Number</label>
                <input
                  type="text"
                  name="registrationNumber"
                  value={formData.registrationNumber}
                  onChange={handleChange}
                  placeholder="Enter registration number"
                  maxLength={50}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="form-card">
          <div className="card-header">
            <h3>Contact Information</h3>
          </div>
          <div className="card-body">
            <div className="form-grid-2">
              <div className="form-field">
                <label>Address Line 1 <span className="required">*</span></label>
                <input
                  type="text"
                  name="address1"
                  value={formData.address1}
                  onChange={handleChange}
                  placeholder="Enter address line 1"
                  required
                  maxLength={100}
                />
              </div>

              <div className="form-field">
                <label>Address Line 2</label>
                <input
                  type="text"
                  name="address2"
                  value={formData.address2}
                  onChange={handleChange}
                  placeholder="Enter address line 2"
                  maxLength={100}
                />
              </div>

              <div className="form-field">
                <label>City <span className="required">*</span></label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  required
                  maxLength={50}
                />
              </div>

              <div className="form-field">
                <label>State / Province</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Enter state or province"
                  maxLength={50}
                />
              </div>

              <div className="form-field">
                <label>Country <span className="required">*</span></label>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Country</option>
                  {countries.map(country => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Zip / Postal Code</label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  placeholder="Enter zip code"
                  maxLength={20}
                />
              </div>

              <div className="form-field">
                <label>Phone Number <span className="required">*</span></label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 234 567 8900"
                  required
                  maxLength={20}
                />
              </div>

              <div className="form-field">
                <label>Fax Number</label>
                <input
                  type="tel"
                  name="fax"
                  value={formData.fax}
                  onChange={handleChange}
                  placeholder="+1 234 567 8901"
                  maxLength={20}
                />
              </div>

              <div className="form-field">
                <label>Email Address <span className="required">*</span></label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="contact@organization.com"
                  required
                  maxLength={100}
                />
              </div>

              <div className="form-field">
                <label>Website</label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="https://www.organization.com"
                  maxLength={100}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="form-card">
          <div className="card-header">
            <h3>Currency & Language Settings</h3>
          </div>
          <div className="card-body">
            <div className="form-grid-2">
              <div className="form-field">
                <label>Transaction Currency <span className="required">*</span></label>
                <select
                  name="transactionCurrency"
                  value={formData.transactionCurrency}
                  onChange={handleChange}
                  required
                >
                  {currencies.map(curr => (
                    <option key={curr} value={curr}>{curr}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Reporting Currency</label>
                <select
                  name="reportingCurrency"
                  value={formData.reportingCurrency}
                  onChange={handleChange}
                >
                  <option value="">Same as Transaction Currency</option>
                  {currencies.map(curr => (
                    <option key={curr} value={curr}>{curr}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Primary Language <span className="required">*</span></label>
                <select
                  name="primaryLanguage"
                  value={formData.primaryLanguage}
                  onChange={handleChange}
                  required
                >
                  {languages.map(lang => (
                    <option key={lang.code} value={lang.code}>{lang.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label>Secondary Language</label>
                <select
                  name="secondaryLanguage"
                  value={formData.secondaryLanguage}
                  onChange={handleChange}
                >
                  <option value="">None</option>
                  {languages.filter(l => l.code !== formData.primaryLanguage).map(lang => (
                    <option key={lang.code} value={lang.code}>{lang.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="form-card">
          <div className="card-header">
            <h3>Financial Year</h3>
          </div>
          <div className="card-body">
            <div className="form-grid-2">
              <div className="form-field">
                <label>Financial Year Start</label>
                <input
                  type="text"
                  name="financialYearStart"
                  value={formData.financialYearStart}
                  onChange={handleChange}
                  placeholder="DD-MMM (e.g., 01-Jan)"
                />
              </div>

              <div className="form-field">
                <label>Financial Year End</label>
                <input
                  type="text"
                  name="financialYearEnd"
                  value={formData.financialYearEnd}
                  onChange={handleChange}
                  placeholder="DD-MMM (e.g., 31-Dec)"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="form-card">
          <div className="card-header">
            <h3>Working Days</h3>
          </div>
          <div className="card-body">
            <div className="working-days-grid">
              {weekDays.map(day => (
                <label key={day} className="day-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.workingDays.includes(day)}
                    onChange={() => handleWorkingDayToggle(day)}
                  />
                  <span className="day-label">{day}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default OrganisationForm;

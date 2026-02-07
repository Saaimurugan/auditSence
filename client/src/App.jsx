import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import useAuthStore from './store/authStore';
import Login from './components/Login';
import FirstLogin from './components/FirstLogin';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import OrganisationList from './components/Organisations/OrganisationList';
import OrganisationForm from './components/Organisations/OrganisationForm';
import ExceptionList from './components/Exceptions/ExceptionList';
import ExceptionForm from './components/Exceptions/ExceptionForm';
import PersonaList from './components/Users/PersonaList';
import PersonaForm from './components/Users/PersonaForm';
import UserList from './components/Users/UserList';
import UserForm from './components/Users/UserForm';
import ComingSoon from './components/Common/ComingSoon';
import './App.css';

function PrivateRoute({ children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function App() {
  const { isAuthenticated, fetchUser } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      fetchUser();
    }
    
    // Set RTL for Arabic
    const lang = localStorage.getItem('language');
    if (lang === 'ar') {
      document.dir = 'rtl';
    }
  }, [isAuthenticated, fetchUser]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/first-login" element={
          <PrivateRoute>
            <FirstLogin />
          </PrivateRoute>
        } />
        
        <Route path="/" element={
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }>
          <Route index element={<Navigate to="/dashboard" />} />
          <Route path="dashboard" element={<Dashboard />} />
          
          {/* Organisation Routes */}
          <Route path="organisations" element={<OrganisationList />} />
          <Route path="organisations/create" element={<OrganisationForm />} />
          <Route path="organisations/levels" element={<ComingSoon title="Organisation Structure Levels" />} />
          
          {/* Exception Routes */}
          <Route path="exceptions" element={<ExceptionList />} />
          <Route path="exceptions/create" element={<ExceptionForm />} />
          <Route path="exceptions/masters" element={<ComingSoon title="Exception Masters" />} />
          
          {/* User Routes */}
          <Route path="users" element={<UserList />} />
          <Route path="users/create" element={<UserForm />} />
          <Route path="users/edit/:id" element={<UserForm />} />
          <Route path="users/authorize/:id" element={<ComingSoon title="User Authorization" />} />
          
          <Route path="personas" element={<PersonaList />} />
          <Route path="users/personas" element={<PersonaList />} />
          <Route path="users/personas/create" element={<PersonaForm />} />
          <Route path="users/personas/edit/:id" element={<PersonaForm />} />
          
          {/* Masters Routes */}
          <Route path="masters/status" element={<ComingSoon title="Status Master" />} />
          <Route path="masters/classification" element={<ComingSoon title="Classification Master" />} />
          <Route path="masters/risk" element={<ComingSoon title="Risk Level Master" />} />
          <Route path="masters/holidays" element={<ComingSoon title="Public Holidays Master" />} />
          
          {/* Reports Routes */}
          <Route path="reports/exceptions" element={<ComingSoon title="Exception Reports" />} />
          <Route path="reports/audit-trail" element={<ComingSoon title="Audit Trail" />} />
          <Route path="reports/analytics" element={<ComingSoon title="Analytics" />} />
          
          {/* Settings Routes */}
          <Route path="settings/profile" element={<ComingSoon title="Profile Settings" />} />
          <Route path="settings/system" element={<ComingSoon title="System Settings" />} />
          <Route path="settings/preferences" element={<ComingSoon title="Preferences" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

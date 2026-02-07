import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import useAuthStore from '../store/authStore';
import LanguageSelector from './LanguageSelector';
import './Layout.css';

function Layout() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuthStore();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    {
      title: 'Dashboard',
      icon: '📊',
      path: '/dashboard',
      submenu: []
    },
    {
      title: 'Admin',
      icon: '⚙️',
      path: '/admin',
      submenu: [
        { title: 'Organisation Master', path: '/organisations', icon: '🏢' },
        { title: 'Structure Levels', path: '/organisations/levels', icon: '🔷' },
        { title: 'User Management', path: '/users', icon: '👥' },
        { title: 'Persona Master', path: '/personas', icon: '👤' }
      ]
    },
    {
      title: 'Exception Management',
      icon: '📋',
      path: '/exceptions',
      submenu: [
        { title: 'Exception Dashboard', path: '/exceptions', icon: '📊' },
        { title: 'Create Exception', path: '/exceptions/create', icon: '➕' },
        { title: 'Exception Masters', path: '/exceptions/masters', icon: '📚' }
      ]
    },
    {
      title: 'Masters',
      icon: '📚',
      path: '/masters',
      submenu: [
        { title: 'Status Master', path: '/masters/status', icon: '🔄' },
        { title: 'Classification Master', path: '/masters/classification', icon: '📑' },
        { title: 'Risk Level Master', path: '/masters/risk', icon: '⚠️' },
        { title: 'Public Holidays', path: '/masters/holidays', icon: '📅' }
      ]
    },
    {
      title: 'Reports',
      icon: '📈',
      path: '/reports',
      submenu: [
        { title: 'Exception Reports', path: '/reports/exceptions', icon: '📊' },
        { title: 'Audit Trail', path: '/reports/audit-trail', icon: '🔍' },
        { title: 'Analytics', path: '/reports/analytics', icon: '📉' }
      ]
    },
    {
      title: 'Settings',
      icon: '⚙️',
      path: '/settings',
      submenu: [
        { title: 'Profile Settings', path: '/settings/profile', icon: '👤' },
        { title: 'System Settings', path: '/settings/system', icon: '🔧' },
        { title: 'Preferences', path: '/settings/preferences', icon: '🎨' }
      ]
    }
  ];

  const [expandedMenus, setExpandedMenus] = useState(['Dashboard']);

  const toggleMenu = (title) => {
    // If sidebar is collapsed, expand it first
    if (sidebarCollapsed) {
      setSidebarCollapsed(false);
      // Also expand the clicked menu
      if (!expandedMenus.includes(title)) {
        setExpandedMenus(prev => [...prev, title]);
      }
      return;
    }
    setExpandedMenus(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className="layout">
      <aside className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo-icon">AS</div>
            {!sidebarCollapsed && <span className="logo-text">Audit Sense</span>}
          </div>
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>

        <div className="sidebar-user">
          <div className="user-avatar-sidebar">{user?.username?.charAt(0)}</div>
          {!sidebarCollapsed && (
            <div className="user-details">
              <div className="user-name-sidebar">{user?.username}</div>
              <div className="user-role-sidebar">{user?.Persona?.name || 'User'}</div>
            </div>
          )}
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <div key={item.title} className="menu-item-container">
              {item.submenu.length > 0 ? (
                <>
                  <button
                    className={`menu-item ${expandedMenus.includes(item.title) ? 'expanded' : ''}`}
                    onClick={() => toggleMenu(item.title)}
                  >
                    <span className="menu-icon">{item.icon}</span>
                    {!sidebarCollapsed && (
                      <>
                        <span className="menu-title">{item.title}</span>
                        <span className="menu-arrow">
                          {expandedMenus.includes(item.title) ? '▼' : '▶'}
                        </span>
                      </>
                    )}
                  </button>
                  {expandedMenus.includes(item.title) && !sidebarCollapsed && (
                    <div className="submenu">
                      {item.submenu.map((subitem) => (
                        <Link
                          key={subitem.path}
                          to={subitem.path}
                          className={`submenu-item ${isActive(subitem.path) ? 'active' : ''}`}
                        >
                          <span className="submenu-icon">{subitem.icon}</span>
                          <span className="submenu-title">{subitem.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.path}
                  className={`menu-item ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => {
                    if (sidebarCollapsed) {
                      setSidebarCollapsed(false);
                    }
                  }}
                >
                  <span className="menu-icon">{item.icon}</span>
                  {!sidebarCollapsed && <span className="menu-title">{item.title}</span>}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-button" onClick={handleLogout}>
            <span className="logout-icon">⏻</span>
            {!sidebarCollapsed && <span className="logout-text">Logout</span>}
          </button>
        </div>
      </aside>

      <div className="main-wrapper">
        <header className="top-navbar">
          <div className="navbar-left">
            <h2 className="page-title">
              {location.pathname === '/dashboard' && 'Dashboard'}
              {location.pathname.startsWith('/organisations') && 'Organisation Management'}
              {location.pathname.startsWith('/exceptions') && 'Exception Management'}
              {location.pathname.startsWith('/users') && 'User Management'}
              {location.pathname.startsWith('/masters') && 'Masters'}
              {location.pathname.startsWith('/reports') && 'Reports'}
            </h2>
          </div>
          
          <div className="navbar-right">
            <LanguageSelector />
            <div className="user-menu">
              <div className="user-avatar-nav">{user?.username?.charAt(0)}</div>
              <span className="user-name-nav">{user?.username}</span>
            </div>
          </div>
        </header>
        
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;

import { useState } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import venturaLogo from '../../assets/ventura-logo.png';
import './AdminLayout.css';

function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [servicesExpanded, setServicesExpanded] = useState(
    location.pathname.includes('/services') || location.pathname.includes('/service-types')
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    navigate('/admin/login');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const tabs = [
    {
      id: 'services',
      label: 'Services',
      path: '/admin/admin_panel/services',
      hasSubmenu: true,
      submenu: [
        { id: 'service-models', label: 'Service Models', path: '/admin/admin_panel/services' },
        { id: 'service-types', label: 'Service Types', path: '/admin/admin_panel/service-types' }
      ]
    },
    { id: 'commodities', label: 'Commodities', path: '/admin/admin_panel/commodities' },
    { id: 'compliance', label: 'Compliance', path: '/admin/admin_panel/compliance' },
    { id: 'quota-requests', label: 'Quota Requests', path: '/admin/admin_panel/quota-requests' },
    { id: 'continents', label: 'Continents', path: '/admin/admin_panel/continents' },
    { id: 'countries', label: 'Countries', path: '/admin/admin_panel/countries' },
    { id: 'settings', label: 'Settings', path: '/admin/admin_panel/settings' }
  ];

  const toggleServices = () => {
    setServicesExpanded(!servicesExpanded);
  };

  return (
    <div className="admin-layout">
      <button
        className="admin-mobile-toggle"
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
      >
        <span className={`admin-hamburger ${sidebarOpen ? 'admin-hamburger--open' : ''}`}>
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>

      {sidebarOpen && <div className="admin-sidebar-overlay" onClick={closeSidebar}></div>}

      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar--open' : ''}`}>
        <div className="admin-logo">
          <img src={venturaLogo} alt="Ventura Trading Logo" />
        </div>
        <nav className="admin-nav admin-nav-main">
          {tabs.map(tab => (
            <div key={tab.id}>
              {tab.hasSubmenu ? (
                <>
                  <div
                    className={`nav-item ${servicesExpanded ? 'expanded' : ''}`}
                    onClick={toggleServices}
                  >
                    <span>{tab.label}</span>
                    <span className="submenu-arrow">{servicesExpanded ? '▼' : '▶'}</span>
                  </div>
                  {servicesExpanded && (
                    <div className="submenu">
                      {tab.submenu.map(subitem => (
                        <NavLink
                          key={subitem.id}
                          to={subitem.path}
                          className={({ isActive }) => isActive ? 'submenu-item active' : 'submenu-item'}
                          onClick={closeSidebar}
                        >
                          {subitem.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <NavLink
                  to={tab.path}
                  className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
                  onClick={closeSidebar}
                >
                  {tab.label}
                </NavLink>
              )}
            </div>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <button onClick={handleLogout} className="logout-button">
            <span className="logout-icon">🚪</span>
            <span>Logout</span>
          </button>
        </div>
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;

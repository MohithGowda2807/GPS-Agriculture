import React from 'react';
import { useApp } from '../../context/AppContext';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: '📊', description: 'Overview' },
  { path: '/gps', label: 'Farm Locator', icon: '📍', description: 'GPS & Maps' },
  { path: '/weather', label: 'Weather', icon: '🌤️', description: 'Intelligence' },
  { path: '/crops', label: 'Crop Advisor', icon: '🌾', description: 'Recommendation' },
  { path: '/disease', label: 'Disease AI', icon: '🔬', description: 'Detection' },
  { path: '/biosafety', label: 'Biosafety', icon: '🛡️', description: 'Alerts' },
  { path: '/irrigation', label: 'Irrigation', icon: '💧', description: 'Smart Watering' },
  { path: '/chatbot', label: 'AI Chat', icon: '🤖', description: 'Assistant' },
];

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, theme, toggleTheme } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className={`sidebar ${sidebarOpen ? 'open' : 'collapsed'}`} id="main-sidebar">
      {/* Logo Section */}
      <div className="sidebar-logo" onClick={() => navigate('/')}>
        <div className="logo-icon">🌾</div>
        {sidebarOpen && (
          <div className="logo-text">
            <span className="logo-title">AgriGuard</span>
            <span className="logo-subtitle">AI</span>
          </div>
        )}
      </div>

      {/* Toggle Button */}
      <button
        className="sidebar-toggle"
        id="sidebar-toggle-btn"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
      >
        <span className={`toggle-icon ${sidebarOpen ? 'open' : ''}`}>❯</span>
      </button>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            id={`nav-${item.path.replace('/', '') || 'dashboard'}`}
            onClick={() => navigate(item.path)}
            title={!sidebarOpen ? item.label : undefined}
          >
            <span className="nav-icon">{item.icon}</span>
            {sidebarOpen && (
              <div className="nav-text">
                <span className="nav-label">{item.label}</span>
                <span className="nav-desc">{item.description}</span>
              </div>
            )}
            {location.pathname === item.path && <span className="active-indicator" />}
          </button>
        ))}
      </nav>

      {/* Theme Toggle */}
      <div className="theme-toggle-container">
        <button 
          className={`theme-toggle-btn ${theme === 'light' ? 'light' : 'dark'}`}
          onClick={toggleTheme}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          <div className="theme-toggle-slider">
            <span className="icon sun">☀️</span>
            <span className="icon moon">🌙</span>
            <div className="theme-toggle-thumb"></div>
          </div>
          {sidebarOpen && <span className="theme-toggle-label">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>}
        </button>
      </div>

      {/* Footer */}
      {sidebarOpen && (
        <div className="sidebar-footer">
          <div className="sidebar-footer-text">
            <span className="version">v1.0.0</span>
            <span className="powered">Powered by AI</span>
          </div>
        </div>
      )}
    </aside>
  );
}

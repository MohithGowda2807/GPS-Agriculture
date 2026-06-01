import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { getRelevantAlerts, calculateRiskScore } from '../../data/alertsData';
import './Dashboard.css';

export default function Dashboard() {
  const { location, weather, diseaseHistory } = useApp();
  const navigate = useNavigate();
  const [risk, setRisk] = useState({ total: 0, level: { label: 'Low', color: '#22c55e' } });

  useEffect(() => {
    const riskScore = calculateRiskScore(location, weather, diseaseHistory);
    setRisk(riskScore);
  }, [location, weather, diseaseHistory]);

  const recentAlerts = getRelevantAlerts(location).slice(0, 3);

  const stats = [
    {
      id: 'stat-temp',
      label: 'Temperature',
      value: weather ? `${weather.current.temp}°C` : '--',
      desc: weather ? weather.current.description : 'Detecting...',
      icon: '🌡️',
      color: 'blue'
    },
    {
      id: 'stat-humidity',
      label: 'Humidity',
      value: weather ? `${weather.current.humidity}%` : '--',
      desc: weather ? (weather.current.humidity > 70 ? 'High Humidity' : 'Optimal') : 'Detecting...',
      icon: '💧',
      color: 'teal'
    },
    {
      id: 'stat-wind',
      label: 'Wind Speed',
      value: weather ? `${weather.current.wind_speed} km/h` : '--',
      desc: weather ? 'Gentle Breeze' : 'Detecting...',
      icon: '💨',
      color: 'lime'
    },
    {
      id: 'stat-risk',
      label: 'Biosafety Risk',
      value: risk.level.label,
      desc: `Score: ${risk.total}/100`,
      icon: '🛡️',
      color: 'risk',
      style: { color: risk.level.color }
    }
  ];

  const quickActions = [
    { id: 'qa-gps', label: 'Farm Locator', icon: '📍', desc: 'Verify GPS farm coordinates', path: '/gps' },
    { id: 'qa-weather', label: 'Weather Forecast', icon: '🌤️', desc: '5-day climate intelligence', path: '/weather' },
    { id: 'qa-crops', label: 'Crop Advisor', icon: '🌾', desc: 'AI suitability recommendation', path: '/crops' },
    { id: 'qa-disease', label: 'Disease AI', icon: '🔬', desc: 'Scan leaf for crop illnesses', path: '/disease' },
    { id: 'qa-biosafety', label: 'Biosafety Alerts', icon: '🛡️', desc: 'Track regional outbreaks', path: '/biosafety' },
    { id: 'qa-irrigation', label: 'Smart Irrigation', icon: '💧', desc: 'Water usage recommendations', path: '/irrigation' }
  ];

  return (
    <div className="dashboard-container animate-fade-in" id="dashboard-page">
      <header className="page-header">
        <h1>Farmer Dashboard</h1>
        <p>
          📍 {location ? `${location.district}, ${location.state}, ${location.country}` : 'Detecting farm location...'}
        </p>
      </header>

      {/* Stats Cards Grid */}
      <section className="grid grid-4 stats-grid" aria-label="Quick Climate and Risk Stats">
        {stats.map((stat) => (
          <div key={stat.id} className="card stat-card" id={stat.id}>
            <div className="stat-card-header">
              <span className="stat-label">{stat.label}</span>
              <span className="stat-icon-wrapper" style={stat.style}>{stat.icon}</span>
            </div>
            <div className="stat-value" style={stat.style}>{stat.value}</div>
            <div className="stat-desc">{stat.desc}</div>
          </div>
        ))}
      </section>

      <div className="dashboard-content-layout">
        {/* Left main pane */}
        <div className="dashboard-main-pane">
          {/* Quick Actions Grid */}
          <section className="dashboard-section">
            <h2 className="section-title">Quick Farming Tools</h2>
            <div className="grid grid-3 quick-actions-grid" aria-label="Tool Navigation Grid">
              {quickActions.map((action) => (
                <button
                  key={action.id}
                  id={action.id}
                  className="card quick-action-card"
                  onClick={() => navigate(action.path)}
                >
                  <span className="action-icon">{action.icon}</span>
                  <h3 className="action-title">{action.label}</h3>
                  <p className="action-desc">{action.desc}</p>
                </button>
              ))}
            </div>
          </section>

          {/* Mini 3-day forecast */}
          {weather && (
            <section className="dashboard-section">
              <h2 className="section-title">Weather Outlook</h2>
              <div className="grid grid-3 mini-forecast-grid" aria-label="3-Day Weather Outlook">
                {weather.forecast.slice(0, 3).map((f, idx) => (
                  <div key={idx} className="card forecast-mini-card">
                    <span className="forecast-day">{f.day}</span>
                    <span className="forecast-icon">{f.icon}</span>
                    <div className="forecast-temp-range">
                      <span className="high">{f.high}°</span>
                      <span className="low">{f.low}°</span>
                    </div>
                    <span className="forecast-desc">{f.description}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right side pane */}
        <aside className="dashboard-side-pane">
          {/* Biosafety Alerts */}
          <section className="dashboard-section">
            <h2 className="section-title">Critical Regional Alerts</h2>
            <div className="alerts-mini-list" aria-label="Regional Safety Warnings">
              {recentAlerts.map((alert) => (
                <div key={alert.id} className="card alert-mini-card">
                  <div className="alert-mini-header">
                    <span className={`badge badge-${alert.severity === 'CRITICAL' || alert.severity === 'HIGH' ? 'red' : 'amber'}`}>
                      {alert.severity}
                    </span>
                    <span className="alert-date">{alert.date}</span>
                  </div>
                  <h4 className="alert-title">{alert.title}</h4>
                  <p className="alert-desc">{alert.description}</p>
                  <button className="btn btn-sm btn-secondary mt-sm" onClick={() => navigate('/biosafety')}>
                    View Threat
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Diagnostics / Activity */}
          <section className="dashboard-section">
            <h2 className="section-title">Recent Activity Log</h2>
            <div className="activity-mini-list" aria-label="Farming History Log">
              {diseaseHistory.length === 0 ? (
                <div className="empty-state-mini">
                  <p>No recent crop diagnoses logged yet.</p>
                  <button className="btn btn-sm btn-primary mt-sm" onClick={() => navigate('/disease')}>
                    Scan Leaf
                  </button>
                </div>
              ) : (
                diseaseHistory.slice(0, 3).map((item) => (
                  <div key={item.id} className="activity-item card">
                    <div className="activity-item-header">
                      <span className="activity-icon">🍃</span>
                      <span className="activity-date">{new Date(item.date).toLocaleDateString()}</span>
                    </div>
                    <div className="activity-details">
                      <strong>{item.disease.plant}</strong> - {item.disease.disease}
                      <div className="activity-meta">Confidence: {item.confidence}%</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

import React, { useEffect, useState, useRef } from 'react';
import L from 'leaflet';
import { useApp } from '../../context/AppContext';
import { calculateRiskScore, getRelevantAlerts, SEVERITY_LEVELS } from '../../data/alertsData';
import './BiosafetyAlerts.css';

export default function BiosafetyAlerts() {
  const { location, weather, diseaseHistory } = useApp();
  const [risk, setRisk] = useState(null);
  const [alerts, setAlerts] = useState([]);
  
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layerGroupRef = useRef(null);

  useEffect(() => {
    const riskScore = calculateRiskScore(location, weather, diseaseHistory);
    setRisk(riskScore);
    
    const relevantAlerts = getRelevantAlerts(location);
    setAlerts(relevantAlerts);
  }, [location, weather, diseaseHistory]);

  // Leaflet Alerts Map integration
  useEffect(() => {
    if (!mapContainerRef.current) return;

    const mapLat = location ? location.lat : 12.9716;
    const mapLng = location ? location.lng : 77.5946;

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapContainerRef.current).setView([mapLat, mapLng], 11);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapInstanceRef.current);

      layerGroupRef.current = L.layerGroup().addTo(mapInstanceRef.current);
    } else {
      mapInstanceRef.current.setView([mapLat, mapLng], 11);
    }

    const layerGroup = layerGroupRef.current;
    layerGroup.clearLayers();

    // Add marker for user farm
    L.marker([mapLat, mapLng])
      .addTo(layerGroup)
      .bindPopup('<strong>📍 Your Farm Location</strong>')
      .openPopup();

    // Map circles for each active alert
    alerts.forEach((alert) => {
      let color = '#ef4444'; // default red
      if (alert.severity === 'CRITICAL') color = '#dc2626';
      else if (alert.severity === 'MEDIUM') color = '#f59e0b';
      else if (alert.severity === 'LOW') color = '#22c55e';

      L.circle([alert.location.lat, alert.location.lng], {
        color: color,
        fillColor: color,
        fillOpacity: 0.15,
        radius: alert.radius_km * 1000 // Radius in meters
      })
        .addTo(layerGroup)
        .bindPopup(`
          <strong>🛡️ Alert: ${alert.title}</strong><br/>
          Severity: ${alert.severity}<br/>
          Source: ${alert.source}<br/>
          Distance: ${alert.distance !== undefined ? `${alert.distance} km` : 'Region'}
        `);
    });

  }, [alerts, location]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="biosafety-container animate-fade-in" id="biosafety-alerts-page">
      <header className="page-header">
        <h1>Biosafety Threat Center</h1>
        <p>Real-time epidemiological risk analysis and regional pest/disease alerts for agricultural protection.</p>
      </header>

      {risk && (
        <section className="grid grid-2 risk-dashboard-row" aria-label="Biosafety risk gauge">
          {/* Risk Level gauge */}
          <div className="card risk-gauge-card">
            <h2>Farm Biosafety Risk Level</h2>
            <div className="gauge-outer-circle">
              <div className="gauge-inner-circle" style={{ borderColor: risk.level.color }}>
                <span className="gauge-score-value">{risk.total}%</span>
                <span className="gauge-score-label" style={{ color: risk.level.color }}>
                  {risk.level.label}
                </span>
              </div>
            </div>
            <p className="risk-level-desc mt-sm text-center">
              Risk score calculates weather vulnerability, historic diagnoses, and regional report vectors.
            </p>
          </div>

          {/* Risk Factors breakdown */}
          <div className="card risk-breakdown-card">
            <h2>Risk Factor Breakdown</h2>
            <div className="breakdown-bars">
              <div className="breakdown-bar-item">
                <div className="breakdown-bar-labels">
                  <span>Weather Incubation Risk</span>
                  <span className="monospace">{risk.weather}/35</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill bg-blue" style={{ width: `${(risk.weather / 35) * 100}%` }} />
                </div>
              </div>

              <div className="breakdown-bar-item">
                <div className="breakdown-bar-labels">
                  <span>Farm Disease Vector History</span>
                  <span className="monospace">{risk.disease}/35</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill bg-amber" style={{ width: `${(risk.disease / 35) * 100}%` }} />
                </div>
              </div>

              <div className="breakdown-bar-item">
                <div className="breakdown-bar-labels">
                  <span>Regional Threat Proximity</span>
                  <span className="monospace">{risk.location}/30</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill bg-red" style={{ width: `${(risk.location / 30) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Epidemic map & Threat listing layout */}
      <div className="biosafety-threat-layout mt-lg">
        {/* Threat Map Card */}
        <div className="card threat-map-card">
          <h2>Active Outbreak Map</h2>
          <div ref={mapContainerRef} className="outbreak-map" id="outbreak-leaflet-map" />
        </div>

        {/* Live Alerts List */}
        <section className="alerts-section">
          <h2 className="section-title mb-md">Active Threat Alerts ({alerts.length})</h2>
          <div className="alerts-large-list" aria-label="Detailed Threat Advisories">
            {alerts.map((alert) => {
              const borderColors = {
                CRITICAL: '#dc2626',
                HIGH: '#ef4444',
                MEDIUM: '#f59e0b',
                LOW: '#22c55e'
              };
              return (
                <div
                  key={alert.id}
                  className="card alert-large-card"
                  id={`threat-${alert.id}`}
                  style={{ borderLeft: `5px solid ${borderColors[alert.severity] || '#ccc'}` }}
                >
                  <div className="alert-large-header">
                    <span className={`badge badge-${alert.severity === 'CRITICAL' || alert.severity === 'HIGH' ? 'red' : alert.severity === 'MEDIUM' ? 'amber' : 'green'}`}>
                      {alert.severity}
                    </span>
                    <span className="alert-source-tag">Source: {alert.source}</span>
                  </div>

                  <h3 className="alert-large-title">{alert.title}</h3>
                  <div className="alert-distance-indicator">
                    📍 Proximity: <strong>{alert.distance !== undefined ? `${alert.distance} km` : 'Regional'}</strong>
                  </div>

                  <p className="alert-large-desc">{alert.description}</p>

                  <div className="affected-crops-row mt-sm">
                    <strong>Affected Crops:</strong>
                    <div className="crop-tags">
                      {alert.affected_crops.map((crop, idx) => (
                        <span key={idx} className="crop-tag">{crop}</span>
                      ))}
                    </div>
                  </div>

                  <div className="preventive-actions mt-md">
                    <h5>Bio-control Actions Required</h5>
                    <ul className="action-checkbox-list">
                      {alert.actions.map((action, idx) => (
                        <li key={idx}>
                          <span className="checkbox-icon">🛡️</span>
                          <span className="action-text">{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

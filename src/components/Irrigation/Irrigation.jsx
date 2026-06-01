import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import './Irrigation.css';

const IRRIGATION_CROPS = [
  { id: 'rice', name: 'Rice', base: 15, emoji: '🌾' },
  { id: 'wheat', name: 'Wheat', base: 6, emoji: '🌾' },
  { id: 'maize', name: 'Maize', base: 8, emoji: '🌽' },
  { id: 'tomato', name: 'Tomato', base: 7, emoji: '🍅' },
  { id: 'cotton', name: 'Cotton', base: 5, emoji: '🌿' },
  { id: 'potato', name: 'Potato', base: 6, emoji: '🥔' },
  { id: 'sugarcane', name: 'Sugarcane', base: 12, emoji: '🎋' },
  { id: 'vegetables', name: 'Vegetables (General)', base: 7, emoji: '🥦' }
];

export default function Irrigation() {
  const { weather } = useApp();
  const [selectedCrop, setSelectedCrop] = useState('rice');
  const [fieldSize, setFieldSize] = useState(100); // in m²
  const [soilMoisture, setSoilMoisture] = useState(40); // percentage

  const [calculation, setCalculation] = useState({ perMeter: 0, total: 0 });
  const [shouldIrrigate, setShouldIrrigate] = useState('Yes');
  const [reason, setReason] = useState('Regular schedule');

  // Skip irrigation if weather rain chance > 60%
  useEffect(() => {
    if (weather && weather.forecast[1]) {
      const tomorrowRain = weather.forecast[1].rain_chance;
      if (tomorrowRain > 60) {
        setShouldIrrigate('No');
        setReason(`Rainfall probability is high (${tomorrowRain}%) tomorrow.`);
      } else if (soilMoisture > 70) {
        setShouldIrrigate('No');
        setReason('Soil saturation is high (above 70%).');
      } else {
        setShouldIrrigate('Yes');
        setReason('Soil moisture levels are low; tomorrow forecast is dry.');
      }
    }
  }, [weather, soilMoisture]);

  // Calculate volume needed
  useEffect(() => {
    const crop = IRRIGATION_CROPS.find(c => c.id === selectedCrop);
    if (!crop) return;

    let baseNeed = crop.base;

    // Adjust for temp
    if (weather && weather.current.temp > 30) {
      baseNeed *= 1.2; // 20% increase for heat evaporation
    }
    // Adjust for humidity
    if (weather && weather.current.humidity < 50) {
      baseNeed *= 1.15; // 15% increase for dry air
    }
    // Adjust for soil moisture
    if (soilMoisture < 30) {
      baseNeed *= 1.25; // 25% increase for parched soil
    } else if (soilMoisture > 65) {
      baseNeed *= 0.5; // 50% decrease for moist soil
    }

    const perMeter = Math.round(baseNeed * 10) / 10;
    const total = Math.round(perMeter * fieldSize);

    setCalculation({ perMeter, total });
  }, [selectedCrop, fieldSize, soilMoisture, weather]);

  // Weekly Schedule generator
  const getWeeklySchedule = () => {
    if (!weather) return [];
    
    return weather.forecast.map((f, idx) => {
      let state = 'Irrigate';
      let scheduleReason = 'Adequate evaporation';
      let colorClass = 'water-blue';

      if (f.rain_chance > 60) {
        state = 'Skip';
        scheduleReason = `Rain forecast (${f.rain_chance}%)`;
        colorClass = 'skip-red';
      } else if (idx % 2 !== 0 && selectedCrop !== 'rice') {
        // Simple alternate day schedule for non-rice
        state = 'Skip';
        scheduleReason = 'Soil conservation day';
        colorClass = 'skip-gray';
      }

      return { day: f.day, state, reason: scheduleReason, icon: f.icon, colorClass };
    });
  };

  const weeklySchedule = getWeeklySchedule();

  return (
    <div className="irrigation-container animate-fade-in" id="irrigation-advisor-page">
      <header className="page-header">
        <h1>Smart Irrigation Advisor</h1>
        <p>Optimize crop watering volume based on local weather sensors and soil moisture inputs.</p>
      </header>

      {/* Hero Status panel */}
      <section className="card status-hero-card mb-lg" id="irrigation-status-hero">
        <div className="status-indicator-block">
          <span className="status-label">Recommended Irrigation Today</span>
          <span className={`status-value ${shouldIrrigate === 'Yes' ? 'text-green' : 'text-red'}`}>
            {shouldIrrigate.toUpperCase()}
          </span>
          <p className="status-reason">{reason}</p>
        </div>
        <div className="droplet-illustration">💧</div>
      </section>

      <div className="irrigation-grid">
        {/* Calculator form */}
        <div className="card calculator-card">
          <h2>Irrigation Calculator</h2>
          
          <div className="crops-form">
            <div className="form-group">
              <label htmlFor="crop-select">Crop Variety</label>
              <select
                id="crop-select"
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
              >
                {IRRIGATION_CROPS.map(c => (
                  <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="field-size">Field Area Size (m²)</label>
              <input
                type="number"
                id="field-size"
                min="10"
                max="5000"
                value={fieldSize}
                onChange={(e) => setFieldSize(Math.max(10, parseInt(e.target.value) || 0))}
              />
            </div>

            <div className="form-group">
              <div className="slider-label-row">
                <label htmlFor="soil-moisture">Current Soil Moisture (%)</label>
                <span className="slider-value">{soilMoisture}%</span>
              </div>
              <input
                type="range"
                id="soil-moisture"
                min="0"
                max="100"
                value={soilMoisture}
                onChange={(e) => setSoilMoisture(parseInt(e.target.value))}
              />
            </div>
          </div>

          <div className="calculator-results mt-lg">
            <div className="calc-result-box">
              <span className="calc-val-label">Water Needed / m²</span>
              <span className="calc-val-metric text-blue">{calculation.perMeter} Liters</span>
            </div>
            <div className="calc-result-box">
              <span className="calc-val-label">Total Volume Required</span>
              <span className="calc-val-metric text-emerald">{calculation.total} Liters</span>
            </div>
          </div>
        </div>

        {/* Schedule panel */}
        <section className="card schedule-card">
          <h2>Weekly Irrigation Schedule</h2>
          <div className="schedule-timeline" aria-label="Irrigation schedule grid">
            {weeklySchedule.map((item, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-day-info">
                  <span className="timeline-day">{item.day}</span>
                  <span className="timeline-weather-icon">{item.icon}</span>
                </div>
                <div className="timeline-action-badge">
                  <span className={`badge badge-schedule ${item.colorClass}`}>{item.state}</span>
                  <span className="timeline-reason-text">{item.reason}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Water factors card */}
      <section className="card water-saving-card mt-lg">
        <h2 className="advisory-title">
          <span>💧</span> Water Conservation Best Practices
        </h2>
        <div className="grid grid-3 conservation-tips-grid" aria-label="Water Conservation Tips">
          <div className="tip-box">
            <h4>Mulching Soils</h4>
            <p>Cover soil with organic straw or leaves to reduce water evaporation by up to 35%.</p>
          </div>
          <div className="tip-box">
            <h4>Drip Irrigation</h4>
            <p>Directs water to the roots, eliminating runoff and weed growth. Efficiency up to 90%.</p>
          </div>
          <div className="tip-box">
            <h4>Early Morning Cycle</h4>
            <p>Irrigate between 5:00 AM and 8:00 AM. Reduced heat prevents evaporation losses.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

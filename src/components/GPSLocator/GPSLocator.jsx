import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { useApp } from '../../context/AppContext';
import './GPSLocator.css';

// Fix for default Leaflet marker assets in standard packagers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function GPSLocator() {
  const { location, detectLocation, locationLoading, locationError } = useApp();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const circleRef = useRef(null);

  useEffect(() => {
    // Only initialize Leaflet map if mapContainerRef is available
    if (!mapContainerRef.current) return;

    // Use current location or fallback to standard demo coordinates
    const startLat = location ? location.lat : 12.9716;
    const startLng = location ? location.lng : 77.5946;

    // Initialize Map Instance
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapContainerRef.current).setView([startLat, startLng], 13);

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(mapInstanceRef.current);
    } else {
      mapInstanceRef.current.setView([startLat, startLng], 13);
    }

    const map = mapInstanceRef.current;

    // Update marker and circle overlays
    if (markerRef.current) {
      markerRef.current.remove();
    }
    if (circleRef.current) {
      circleRef.current.remove();
    }

    markerRef.current = L.marker([startLat, startLng])
      .addTo(map)
      .bindPopup(location ? `📍 Your Farm: ${location.district}` : '📍 Default Farm Location')
      .openPopup();

    circleRef.current = L.circle([startLat, startLng], {
      color: '#22c55e',
      fillColor: '#22c55e',
      fillOpacity: 0.15,
      radius: 500, // 500 meter accuracy area visualizer
    }).addTo(map);

    // Cleanup on unmount
    return () => {
      if (mapInstanceRef.current) {
        // We do not destroy the map on quick re-renders to prevent map flickering,
        // but we clean up references when component is unmounted.
      }
    };
  }, [location]);

  // Handle map instance destroy on unmount
  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="gps-container animate-fade-in" id="gps-locator-page">
      <header className="page-header">
        <h1>Farm GPS Locator</h1>
        <p>Pinpoint your farm coordinates to receive hyper-local weather alerts and crop suggestions.</p>
      </header>

      <div className="gps-layout">
        {/* Leaflet Map Card */}
        <div className="card map-card">
          <div ref={mapContainerRef} className="farm-map" id="farm-gps-map" />
        </div>

        {/* Location Coordinates Panel */}
        <div className="card location-details-panel">
          <h2 className="panel-title">Farm Coordinates</h2>
          
          <div className="coord-rows">
            <div className="coord-row">
              <span className="coord-label">Latitude</span>
              <span className="coord-value monospace">{location ? location.lat.toFixed(6) : '--'}</span>
            </div>
            <div className="coord-row">
              <span className="coord-label">Longitude</span>
              <span className="coord-value monospace">{location ? location.lng.toFixed(6) : '--'}</span>
            </div>
            <div className="divider" />
            <div className="coord-row">
              <span className="coord-label">District</span>
              <span className="coord-value">{location ? location.district : '--'}</span>
            </div>
            <div className="coord-row">
              <span className="coord-label">State</span>
              <span className="coord-value">{location ? location.state : '--'}</span>
            </div>
            <div className="coord-row">
              <span className="coord-label">Country</span>
              <span className="coord-value">{location ? location.country : '--'}</span>
            </div>
          </div>

          {locationError && (
            <div className="location-error-alert">
              ⚠️ Geolocation Access Refused: {locationError}. Using default regional simulation.
            </div>
          )}

          <button
            className="btn btn-primary locate-btn mt-lg"
            id="detect-gps-btn"
            disabled={locationLoading}
            onClick={detectLocation}
          >
            {locationLoading ? (
              <>
                <span className="mini-spinner" /> Finding Location...
              </>
            ) : (
              'Detect Farm Location'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

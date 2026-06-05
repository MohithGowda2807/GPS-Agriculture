import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext(null);

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}

const DEMO_WEATHER = {
  current: {
    temp: 28.5,
    feels_like: 31.2,
    humidity: 72,
    pressure: 1012,
    wind_speed: 12.4,
    wind_deg: 180,
    description: 'Partly Cloudy',
    icon: '⛅',
    visibility: 8000,
    uvi: 6.2,
    dew_point: 22.1
  },
  forecast: [
    { day: 'Today', high: 32, low: 24, icon: '⛅', description: 'Partly Cloudy', humidity: 72, rain_chance: 20, wind: 12 },
    { day: 'Tomorrow', high: 30, low: 23, icon: '🌧️', description: 'Light Rain', humidity: 85, rain_chance: 75, wind: 18 },
    { day: 'Day 3', high: 29, low: 22, icon: '🌧️', description: 'Moderate Rain', humidity: 90, rain_chance: 90, wind: 22 },
    { day: 'Day 4', high: 31, low: 24, icon: '🌤️', description: 'Mostly Sunny', humidity: 65, rain_chance: 10, wind: 10 },
    { day: 'Day 5', high: 33, low: 25, icon: '☀️', description: 'Clear Sky', humidity: 55, rain_chance: 5, wind: 8 }
  ],
  alerts: [
    { type: 'Rain Advisory', message: 'Heavy rainfall expected in next 48 hours. Delay irrigation and outdoor activities.', severity: 'warning' },
  ]
};

const DEMO_LOCATION = {
  lat: 12.9716,
  lng: 77.5946,
  district: 'Bangalore Rural',
  state: 'Karnataka',
  country: 'India'
};

export function AppProvider({ children }) {
  const [location, setLocation] = useState(() => {
    const saved = localStorage.getItem('agriguard_location');
    return saved ? JSON.parse(saved) : null;
  });
  const [weather, setWeather] = useState(DEMO_WEATHER);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [diseaseHistory, setDiseaseHistory] = useState(() => {
    const saved = localStorage.getItem('agriguard_disease_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [alerts, setAlerts] = useState([]);
  
  // Theme state
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('agriguard_theme');
    return savedTheme ? savedTheme : 'dark';
  });

  // Detect GPS location
  const detectLocation = useCallback(() => {
    setLocationLoading(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      // Fallback to demo location
      setLocation(DEMO_LOCATION);
      localStorage.setItem('agriguard_location', JSON.stringify(DEMO_LOCATION));
      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        // Reverse geocode using Nominatim
        let district = 'Unknown District';
        let state = 'Unknown State';
        let country = 'Unknown';
        try {
          const resp = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&zoom=10`,
            { headers: { 'Accept-Language': 'en' } }
          );
          const data = await resp.json();
          district = data.address?.county || data.address?.city || data.address?.town || 'Unknown District';
          state = data.address?.state || 'Unknown State';
          country = data.address?.country || 'Unknown';
        } catch (e) {
          console.warn('Reverse geocoding failed, using coords only');
        }
        const loc = { lat: latitude, lng: longitude, district, state, country };
        setLocation(loc);
        localStorage.setItem('agriguard_location', JSON.stringify(loc));
        setLocationLoading(false);
      },
      (err) => {
        console.warn('Geolocation error, using demo:', err.message);
        setLocation(DEMO_LOCATION);
        localStorage.setItem('agriguard_location', JSON.stringify(DEMO_LOCATION));
        setLocationError(err.message);
        setLocationLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  }, []);

  // Initialize location on mount
  useEffect(() => {
    if (!location) {
      detectLocation();
    }
  }, [location, detectLocation]);

  // Save disease history
  useEffect(() => {
    localStorage.setItem('agriguard_disease_history', JSON.stringify(diseaseHistory));
  }, [diseaseHistory]);

  const addDiseaseRecord = useCallback((record) => {
    setDiseaseHistory(prev => [{ ...record, id: Date.now(), date: new Date().toISOString() }, ...prev]);
  }, []);

  // Handle theme changes
  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
    localStorage.setItem('agriguard_theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  const value = {
    location,
    setLocation,
    detectLocation,
    locationLoading,
    locationError,
    weather,
    setWeather,
    sidebarOpen,
    setSidebarOpen,
    diseaseHistory,
    addDiseaseRecord,
    alerts,
    setAlerts,
    theme,
    toggleTheme,
    DEMO_WEATHER,
    DEMO_LOCATION
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export default AppContext;

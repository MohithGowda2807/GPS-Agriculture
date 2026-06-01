import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/common/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import GPSLocator from './components/GPSLocator/GPSLocator';
import Weather from './components/Weather/Weather';
import CropRecommendation from './components/CropRecommendation/CropRecommendation';
import DiseaseDetection from './components/DiseaseDetection/DiseaseDetection';
import BiosafetyAlerts from './components/BiosafetyAlerts/BiosafetyAlerts';
import Irrigation from './components/Irrigation/Irrigation';
import Chatbot from './components/Chatbot/Chatbot';
import { useApp } from './context/AppContext';

export default function App() {
  const { sidebarOpen } = useApp();

  return (
    <div className="app-layout">
      <Sidebar />
      <main className={`main-content ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/gps" element={<GPSLocator />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/crops" element={<CropRecommendation />} />
          <Route path="/disease" element={<DiseaseDetection />} />
          <Route path="/biosafety" element={<BiosafetyAlerts />} />
          <Route path="/irrigation" element={<Irrigation />} />
          <Route path="/chatbot" element={<Chatbot />} />
        </Routes>
      </main>
    </div>
  );
}

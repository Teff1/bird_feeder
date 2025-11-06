import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import FeederAnalyticsPage from './pages/FeederAnalyticsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/feederAnalytics/:feederId" element={<FeederAnalyticsPage />} />
      </Routes>
    </Router>
  );
}

export default App;

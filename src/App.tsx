import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HomePage from './components/HomePage';
import StationDashboard from './components/StationDashboard';
import {
  StationsView,
  AnalyticsView,
  SimulationsView,
  AlertsView,
  SettingsView,
} from './components/OtherViews';

export default function App() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans selection:bg-sky-600 selection:text-white relative overflow-x-hidden">
        {/* High Quality Snowy Polar Region Background Image (antartica_image.png) with Low Opacity */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <img
            src="/antartica_image.png"
            alt="Snowy Polar Landscape Background"
            className="w-full h-full object-cover object-center opacity-20 filter saturate-90 contrast-110 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-100/75 via-slate-50/85 to-slate-100/90" />
        </div>

        <div className="flex flex-1 relative z-10">
          {/* Dynamic Left Sidebar */}
          <Sidebar
            isOpen={isMobileSidebarOpen}
            onCloseMobile={() => setIsMobileSidebarOpen(false)}
          />

          {/* Main App Container */}
          <div className="flex-1 flex flex-col min-w-0">
            {/* Top Header */}
            <Header
              onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
              isMobileSidebarOpen={isMobileSidebarOpen}
            />

            {/* Main Content Area */}
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/stations" element={<StationsView />} />
                <Route path="/stations/:stationId" element={<StationDashboard />} />
                <Route path="/analytics" element={<AnalyticsView />} />
                <Route path="/simulations" element={<SimulationsView />} />
                <Route path="/alerts" element={<AlertsView />} />
                <Route path="/settings" element={<SettingsView />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

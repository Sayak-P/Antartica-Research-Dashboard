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
  ReportsView,
  SettingsView,
} from './components/OtherViews';

export default function App() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50/70 text-slate-800 flex flex-col font-sans selection:bg-sky-200 selection:text-sky-900">
        <div className="flex flex-1 relative">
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
                <Route path="/reports" element={<ReportsView />} />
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

import { useState, useRef, useEffect } from 'react';
import { Bell, Radio, Menu, X, CheckCircle2 } from 'lucide-react';
import { MOCK_ALERTS } from '../data/mockData';

interface HeaderProps {
  onToggleMobileSidebar: () => void;
  isMobileSidebarOpen: boolean;
}

export default function Header({
  onToggleMobileSidebar,
  isMobileSidebarOpen,
}: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(MOCK_ALERTS.length);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close notifications on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      id="main-app-header"
      className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 h-16 px-4 sm:px-6 flex items-center justify-between text-slate-900 shadow-xs"
    >
      {/* Left side: Mobile Toggle & Page Title */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          id="btn-sidebar-mobile-toggle"
          type="button"
          onClick={onToggleMobileSidebar}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-300 transition-colors"
        >
          {isMobileSidebarOpen ? (
            <X className="w-5 h-5 text-slate-700" />
          ) : (
            <Menu className="w-5 h-5 text-slate-700" />
          )}
        </button>

        {/* Title */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-sky-600 border border-sky-700 flex items-center justify-center text-white">
            <Radio className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-none uppercase font-mono">
              Antarctic Digital Twin
            </h1>
            <span className="hidden sm:inline-block text-[11px] text-slate-500 font-medium mt-0.5">
              National Centre for Polar and Ocean Research (NCPOR)
            </span>
          </div>
        </div>
      </div>

      {/* Right side: Notification */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Notification Icon & Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            id="btn-notifications"
            type="button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              if (!showNotifications) {
                setUnreadCount(0);
              }
            }}
            aria-label="Notifications"
            className="relative p-2 text-slate-700 hover:text-sky-700 hover:bg-slate-100 border border-slate-300 transition-colors cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 flex h-2 w-2 bg-rose-500" />
            )}
          </button>

          {/* Notifications Dropdown Popover */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-300 shadow-xl p-4 z-50 text-left">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-sky-600" />
                  <span className="text-xs font-bold text-slate-900 font-mono uppercase tracking-wider">
                    Station Telemetry Alerts
                  </span>
                </div>
                <span className="text-[10px] text-emerald-600 font-mono font-bold">LIVE FEED</span>
              </div>

              <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto mt-2">
                {MOCK_ALERTS.map((alert) => (
                  <div key={alert.id} className="py-2.5 px-2 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-bold text-sky-700 font-mono uppercase">
                        {alert.stationName}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {alert.timestamp}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-800">
                      {alert.title}
                    </p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      {alert.message}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-3 mt-2 border-t border-slate-200 flex items-center justify-between text-xs text-sky-700 font-mono">
                <span className="flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> MONITORED
                </span>
                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  className="text-slate-500 hover:text-slate-900 cursor-pointer uppercase font-bold"
                >
                  DISMISS
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

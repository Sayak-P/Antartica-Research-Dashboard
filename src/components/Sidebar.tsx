import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Compass,
  BarChart3,
  Cpu,
  BellRing,
  Settings,
  Thermometer,
  Shield,
  HelpCircle,
  ExternalLink,
} from 'lucide-react';
import { STATIONS } from '../data/mockData';

interface SidebarProps {
  isOpen: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({ isOpen, onCloseMobile }: SidebarProps) {
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Stations', path: '/stations', icon: Compass },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
    { label: 'Simulations', path: '/simulations', icon: Cpu },
    {
      label: 'Alerts',
      path: '/alerts',
      icon: BellRing,
      badge: '2',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-300',
    },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  const isCurrentActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/' || location.pathname === '';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container - Sharp Pointy Minimal Light Mode */}
      <aside
        id="app-dynamic-sidebar"
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white/95 backdrop-blur-md border-r border-slate-200 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-10 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Top Brand Area */}
          <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-200 bg-slate-50/80">
            <div className="w-8 h-8 bg-sky-600 flex items-center justify-center text-white border border-sky-700">
              <Thermometer className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="block font-bold text-slate-900 text-sm tracking-tight font-mono uppercase">
                Antarctic Twin
              </span>
              <span className="block text-[10px] text-sky-700 font-bold tracking-widest uppercase">
                Polar Operations
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="py-4 px-3 space-y-1 font-mono">
            <div className="px-3 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              NAVIGATION
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isCurrentActive(item.path);

              return (
                <Link
                  key={item.label}
                  id={`nav-item-${item.label.toLowerCase()}`}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={`flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-150 border-l-2 uppercase ${
                    active
                      ? 'bg-sky-50 text-sky-700 border-sky-600 font-bold'
                      : 'border-transparent text-slate-700 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        active ? 'text-sky-600' : 'text-slate-500 group-hover:text-sky-600'
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 border ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Research Stations Quick Access Sub-Section */}
          <div className="px-3 pt-3 mt-3 border-t border-slate-200 font-mono">
            <div className="px-3 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center justify-between">
              <span>STATIONS</span>
              <span className="text-[10px] text-emerald-600 font-bold">2 ACTIVE</span>
            </div>

            <div className="space-y-1">
              <Link
                to="/stations/maitri"
                onClick={onCloseMobile}
                className={`flex items-center justify-between px-3 py-2 text-xs font-medium border-l-2 uppercase transition-colors ${
                  location.pathname === '/stations/maitri'
                    ? 'bg-sky-50 text-sky-700 border-sky-600 font-bold'
                    : 'border-transparent text-slate-700 hover:bg-slate-100/80 hover:text-slate-900'
                }`}
              >
                <span className="truncate">{STATIONS.maitri.name}</span>
                <span className="text-[11px] text-sky-700 font-mono font-bold">
                  {STATIONS.maitri.temperature}°C
                </span>
              </Link>

              <Link
                to="/stations/bharati"
                onClick={onCloseMobile}
                className={`flex items-center justify-between px-3 py-2 text-xs font-medium border-l-2 uppercase transition-colors ${
                  location.pathname === '/stations/bharati'
                    ? 'bg-sky-50 text-sky-700 border-sky-600 font-bold'
                    : 'border-transparent text-slate-700 hover:bg-slate-100/80 hover:text-slate-900'
                }`}
              >
                <span className="truncate">{STATIONS.bharati.name}</span>
                <span className="text-[11px] text-sky-700 font-mono font-bold">
                  {STATIONS.bharati.temperature}°C
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Station Status Info */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/60 font-mono">
          <div className="bg-white p-3 border border-slate-200 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5 text-sky-600" />
              <span>ISRO & NCAOR GRID</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">
              Secure polar telemetry linked via GSAT satellite transponders.
            </p>
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-sky-700 font-mono font-bold">
              <span className="flex items-center gap-1">
                <HelpCircle className="w-3 h-3 text-slate-400" /> DOCS
              </span>
              <ExternalLink className="w-3 h-3" />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

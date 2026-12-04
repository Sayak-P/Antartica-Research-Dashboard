import { useState, useEffect } from 'react';
import { Compass, Sparkles, Activity } from 'lucide-react';
import { STATIONS, QUICK_ACCESS_ITEMS, HERO_BANNER_IMAGE } from '../data/mockData';
import { QuickAccessItem, StationData } from '../types';
import { api } from '../api/client';
import StationCard from './StationCard';
import QuickAccessCard from './QuickAccessCard';
import QuickAccessModal from './QuickAccessModal';

export default function HomePage() {
  const [selectedQuickAccess, setSelectedQuickAccess] = useState<QuickAccessItem | null>(null);
  const [stations, setStations] = useState<Record<'maitri' | 'bharati', StationData>>(STATIONS);

  useEffect(() => {
    let isMounted = true;
    api.getStations().then((list) => {
      if (isMounted && list && list.length > 0) {
        const stationMap: Record<string, StationData> = {};
        list.forEach((s) => {
          stationMap[s.id] = s;
        });
        if (stationMap.maitri && stationMap.bharati) {
          setStations(stationMap as Record<'maitri' | 'bharati', StationData>);
        }
      }
    });
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="space-y-10 pb-16 font-sans">
      {/* 1. HERO SECTION - Sharp Pointy Minimal Container (Light Mode) */}
      <section
        id="hero-section"
        className="relative border border-slate-200 bg-white min-h-[320px] flex items-center overflow-hidden shadow-xs"
      >
        {/* Antarctic Background Image with Subtle Light Overlay */}
        <img
          src={HERO_BANNER_IMAGE}
          alt="Antarctic Landscape"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center brightness-95 saturate-75"
        />

        {/* Crisp Light Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/40" />

        {/* Hero Content */}
        <div className="relative z-10 p-8 sm:p-12 max-w-2xl text-slate-900 space-y-4">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-50 border border-sky-300 text-sky-800 text-xs font-mono font-bold tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5 text-sky-600" />
            <span>National Centre for Polar and Ocean Research</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight font-mono uppercase">
            Monitor India’s Antarctic Research Stations
          </h1>

          <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
            Select a station to view its infrastructure, energy, environmental and operational telemetry data.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-800 font-mono font-bold">
            <span className="flex items-center gap-1.5 bg-white/90 px-3 py-1.5 border border-slate-300 shadow-2xs">
              <Activity className="w-3.5 h-3.5 text-emerald-600" />
              2 PERMANENT STATIONS ACTIVE
            </span>
            <span className="flex items-center gap-1.5 bg-white/90 px-3 py-1.5 border border-slate-300 shadow-2xs">
              <Compass className="w-3.5 h-3.5 text-sky-600" />
              EAST ANTARCTICA TERRITORY
            </span>
          </div>
        </div>
      </section>

      {/* 2. STATION SELECTION SECTION */}
      <section id="station-selection-section" className="space-y-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight uppercase font-mono border-l-3 border-sky-600 pl-3">
            Select a Station
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Choose a research station to launch live telemetry dashboard.
          </p>
        </div>

        {/* Two Large Station Cards Side-by-Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StationCard station={stations.maitri} />
          <StationCard station={stations.bharati} />
        </div>
      </section>

      {/* 3. QUICK ACCESS SECTION */}
      <section id="quick-access-section" className="space-y-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight uppercase font-mono border-l-3 border-sky-600 pl-3">
            Quick Access
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Instant insights across common polar telemetry channels.
          </p>
        </div>

        {/* Four Simple Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_ACCESS_ITEMS.map((item) => (
            <QuickAccessCard
              key={item.id}
              item={item}
              onClick={(clickedItem) => setSelectedQuickAccess(clickedItem)}
            />
          ))}
        </div>
      </section>

      {/* 4. FOOTER */}
      <footer
        id="app-home-footer"
        className="pt-8 mt-12 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 font-mono"
      >
        <p className="text-center sm:text-left">
          AntarcticTwin — Digital monitoring platform for Indian Antarctic research stations.
        </p>
        <div className="flex items-center gap-4 text-slate-500">
          <span>Telemetry Protocol v4.2</span>
          <span>•</span>
          <span>ISEA 45th Expedition</span>
        </div>
      </footer>

      {/* Quick Access Details Modal */}
      <QuickAccessModal
        item={selectedQuickAccess}
        onClose={() => setSelectedQuickAccess(null)}
      />
    </div>
  );
}

import { useState } from 'react';
import { Layers, Activity, Cpu, ShieldCheck, Thermometer, Zap, Eye } from 'lucide-react';
import { StationData, TwinModule } from '../types';
import StatusBadge from './StatusBadge';

interface DigitalTwinViewProps {
  station: StationData;
}

export default function DigitalTwinView({ station }: DigitalTwinViewProps) {
  const [activeModuleId, setActiveModuleId] = useState<string>(
    station.digitalTwinModules[0]?.id || ''
  );
  const [viewMode, setViewMode] = useState<'schematic' | 'satellite'>('schematic');

  const selectedModule =
    station.digitalTwinModules.find((m) => m.id === activeModuleId) ||
    station.digitalTwinModules[0];

  return (
    <div
      id="digital-twin-view-container"
      className="bg-white rounded-2xl border border-sky-100/90 shadow-sm p-6 overflow-hidden"
    >
      {/* Top Header of Digital Twin */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-sky-50 text-sky-600">
              <Layers className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              2D Digital Twin Model — {station.name}
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Real-time telemetry spatial map & modular component health status
          </p>
        </div>

        {/* View Toggle and Health Summary */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-medium">
            <button
              type="button"
              onClick={() => setViewMode('schematic')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewMode === 'schematic'
                  ? 'bg-white text-sky-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2D Schematic
            </button>
            <button
              type="button"
              onClick={() => setViewMode('satellite')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewMode === 'satellite'
                  ? 'bg-white text-sky-700 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Exterior Visual
            </button>
          </div>

          <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-sky-50 text-sky-700 border border-sky-100">
            <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
            <span>Structural Integrity: {station.infrastructure.overallHealthPercent}%</span>
          </span>
        </div>
      </div>

      {/* Main Twin Layout Area */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Visual/Schematic Board */}
        <div className="lg:col-span-8">
          <div className="relative w-full aspect-16/10 rounded-xl bg-slate-900 border border-sky-900/40 overflow-hidden shadow-inner flex items-center justify-center">
            {viewMode === 'schematic' ? (
              <div className="relative w-full h-full p-4 select-none">
                {/* Polar Blueprint Background Grid */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern id="twin-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#38bdf8" strokeWidth="0.8" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#twin-grid)" />
                </svg>

                {/* Status Overlay HUD */}
                <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-sky-500/30 text-[11px] text-sky-200">
                  <Activity className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
                  <span>CAD Model Synchronized • Scale 1:250</span>
                </div>

                <div className="absolute top-3 right-3 z-10 text-[11px] font-mono text-sky-300/80 bg-slate-900/80 px-2.5 py-1 rounded border border-slate-800">
                  {station.coordinates}
                </div>

                {/* Interactive Blueprint Sectors */}
                <div className="relative w-full h-full">
                  {station.digitalTwinModules.map((module) => {
                    const isSelected = module.id === selectedModule?.id;
                    return (
                      <button
                        key={module.id}
                        type="button"
                        onClick={() => setActiveModuleId(module.id)}
                        style={{
                          left: `${module.x}%`,
                          top: `${module.y}%`,
                          width: `${module.width}%`,
                          height: `${module.height}%`,
                        }}
                        className={`absolute rounded-xl transition-all duration-200 p-3 text-left border flex flex-col justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-sky-500/25 border-sky-400 shadow-lg shadow-sky-500/20 ring-2 ring-sky-400'
                            : 'bg-slate-800/80 border-sky-900/60 hover:bg-slate-800 hover:border-sky-500/60'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`text-xs font-semibold tracking-wide truncate ${
                              isSelected ? 'text-white' : 'text-sky-100'
                            }`}
                          >
                            {module.name}
                          </span>
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isSelected ? 'bg-sky-400 animate-ping' : 'bg-emerald-400'
                            }`}
                          />
                        </div>

                        <div className="flex items-center gap-2 text-[11px] text-sky-200/90 font-mono">
                          <span className="flex items-center gap-0.5">
                            <Thermometer className="w-3 h-3 text-sky-300" />
                            {module.temp}
                          </span>
                          <span className="flex items-center gap-0.5">
                            <Zap className="w-3 h-3 text-amber-300" />
                            {module.power}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Bottom Guide */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-sky-400" /> Click any module to inspect real-time sensor parameters
                  </span>
                  <span className="font-mono text-slate-500">Telemetry Refresh: 1000ms</span>
                </div>
              </div>
            ) : (
              <div className="relative w-full h-full">
                <img
                  src={station.image}
                  alt={station.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent flex items-end p-4">
                  <div className="text-white text-xs">
                    <span className="font-semibold block">{station.name} Outer Structure</span>
                    <span className="text-slate-300">Exterior thermal insulation & composite weather shell</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Module Telemetry Detail Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-4 bg-sky-50/50 rounded-xl p-4 border border-sky-100">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Module Inspector
              </span>
              <StatusBadge status={selectedModule?.status || 'Optimal'} size="sm" />
            </div>

            <h3 className="text-base font-bold text-slate-900 mb-1">
              {selectedModule?.name}
            </h3>

            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              {selectedModule?.description}
            </p>

            {/* Sub-parameters */}
            <div className="space-y-2.5">
              <div className="bg-white p-3 rounded-lg border border-sky-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Thermometer className="w-4 h-4 text-sky-600" /> Internal Climate
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  {selectedModule?.temp}
                </span>
              </div>

              <div className="bg-white p-3 rounded-lg border border-sky-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-500" /> Current Power Draw
                </span>
                <span className="text-sm font-semibold text-slate-800">
                  {selectedModule?.power}
                </span>
              </div>

              <div className="bg-white p-3 rounded-lg border border-sky-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-indigo-500" /> Automated Telemetry
                </span>
                <span className="text-xs font-semibold text-emerald-600">
                  Connected & Nominal
                </span>
              </div>

              <div className="bg-white p-3 rounded-lg border border-sky-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-sky-500" /> Fire & Atmosphere Guard
                </span>
                <span className="text-xs font-semibold text-slate-700">
                  Dual Redundant (0 ppm CO)
                </span>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-sky-100/70 text-[11px] text-slate-500 flex items-center justify-between">
            <span>Module Type: <strong className="capitalize text-slate-700">{selectedModule?.type}</strong></span>
            <span className="text-sky-700 font-medium">Synced with NCPOR Goa</span>
          </div>
        </div>
      </div>
    </div>
  );
}

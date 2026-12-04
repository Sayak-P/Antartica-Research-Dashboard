import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  BellRing,
  Settings,
  ArrowLeft,
  Download,
  Sliders,
  Zap,
  Flame,
  Thermometer,
  Wind,
  ShieldAlert,
  LineChart as LineChartIcon,
  Maximize2,
  X,
  Grid,
} from 'lucide-react';
import { STATIONS, MOCK_ALERTS } from '../data/mockData';
import StationCard from './StationCard';
import { useState, useEffect, useCallback } from 'react';
import { api, SimulationResponse, SimulationParams, AlternativeOption } from '../api/client';
import { StationAlert } from '../types';

// Stations List View (Sharp Pointy Light Mode Terminal Style)
export function StationsView() {
  const navigate = useNavigate();
  return (
    <div className="space-y-6 pb-12 font-mono">
      <div className="flex items-center justify-between">
        <div>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 transition-colors mb-3 cursor-pointer uppercase tracking-wider"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>[BACK TO TERMINAL HOME]</span>
          </button>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight uppercase">
            INDIAN ANTARCTIC RESEARCH STATIONS
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Active scientific installations in East Antarctica under NCAOR / NCPOR operational command.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StationCard station={STATIONS.maitri} />
        <StationCard station={STATIONS.bharati} />
      </div>
    </div>
  );
}

// Analytics View with Visual Grid Graphs & Fullscreen Capability (Sharp Pointy Light Mode Style)
export function AnalyticsView() {
  const navigate = useNavigate();
  const [fullscreenGraph, setFullscreenGraph] = useState<'thermal' | 'power' | 'wind' | null>(null);

  // Time-Series Sample Datasets for Maitri & Bharati
  const timeLabels = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const thermalData = {
    maitri: [-26, -29, -32, -28, -25, -27, -28],
    bharati: [-22, -24, -27, -23, -21, -25, -25],
  };

  const powerData = {
    maitriGen: [180, 185, 175, 190, 185, 182, 185],
    bharatiGen: [235, 240, 230, 245, 240, 238, 240],
  };

  const windData = {
    maitri: [52, 68, 85, 45, 38, 60, 48],
    bharati: [35, 42, 58, 32, 28, 45, 36],
  };

  // Helper SVG curve builder with y-min and y-max scaling
  const getSvgPath = (points: number[], width: number, height: number, minVal: number, maxVal: number) => {
    const range = maxVal - minVal || 1;
    const coords = points.map((val, idx) => {
      const x = (idx / (points.length - 1)) * width;
      const y = height - ((val - minVal) / range) * (height - 20) - 10;
      return { x, y };
    });

    return coords.reduce((acc, pt, i) => {
      if (i === 0) return `M ${pt.x},${pt.y}`;
      const prev = coords[i - 1];
      const cx1 = prev.x + (pt.x - prev.x) / 2;
      const cy1 = prev.y;
      const cx2 = prev.x + (pt.x - prev.x) / 2;
      const cy2 = pt.y;
      return `${acc} C ${cx1},${cy1} ${cx2},${cy2} ${pt.x},${pt.y}`;
    }, '');
  };

  return (
    <div className="space-y-6 pb-12 font-mono">
      {/* Top Header */}
      <button
        type="button"
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 transition-colors cursor-pointer uppercase tracking-wider"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>[BACK TO TERMINAL HOME]</span>
      </button>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-50 border border-slate-300 text-sky-700 flex items-center justify-center shrink-0">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight uppercase">STATION COMPARATIVE ANALYTICS</h2>
            <p className="text-xs text-slate-600 mt-0.5">Visual grid telemetry metrics across thermal, microgrid power & wind vectors</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => alert('Exporting telemetry dataset (CSV/JSON)...')}
          className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-slate-300 hover:border-sky-600 text-sky-700 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer shrink-0 shadow-xs"
        >
          <Download className="w-4 h-4" />
          <span>EXPORT DATASET</span>
        </button>
      </div>

      {/* Grid of Visual Telemetry Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* GRAPH 1: Thermal Gradient Comparison */}
        <div className="bg-white p-5 border border-slate-200 shadow-xs space-y-4 relative group">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-sky-700" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">THERMAL GRADIENT COMPARISON (°C)</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-500 uppercase">PAST 7 DAYS</span>
              <button
                type="button"
                title="Fullscreen Graph"
                onClick={() => setFullscreenGraph('thermal')}
                className="p-1.5 text-slate-500 hover:text-sky-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* SVG Visual Line Graph with Background Grid Lines */}
          <div className="bg-slate-50 p-4 border border-slate-200 relative">
            <svg viewBox="0 0 400 130" className="w-full h-36 overflow-visible">
              {/* Horizontal Grid Lines */}
              <line x1="0" y1="20" x2="400" y2="20" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="55" x2="400" y2="55" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="90" x2="400" y2="90" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />

              {/* Vertical Grid Lines */}
              {[0, 66, 133, 200, 266, 333, 400].map((x, i) => (
                <line key={i} x1={x} y1="0" x2={x} y2="110" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="2 2" />
              ))}

              {/* Y-Axis Labels */}
              <text x="5" y="18" fill="#64748b" fontSize="9" fontFamily="monospace">-15°C</text>
              <text x="5" y="53" fill="#64748b" fontSize="9" fontFamily="monospace">-25°C</text>
              <text x="5" y="88" fill="#64748b" fontSize="9" fontFamily="monospace">-35°C</text>

              {/* Maitri Path (Cyan/Sky) */}
              <path
                d={getSvgPath(thermalData.maitri, 400, 110, -40, -15)}
                fill="none"
                stroke="#0284c7"
                strokeWidth="3"
                strokeLinecap="square"
              />
              {/* Bharati Path (Blue) */}
              <path
                d={getSvgPath(thermalData.bharati, 400, 110, -40, -15)}
                fill="none"
                stroke="#2563eb"
                strokeWidth="3"
                strokeDasharray="4 2"
                strokeLinecap="square"
              />
            </svg>

            {/* X-Axis Labels */}
            <div className="flex justify-between text-[10px] text-slate-500 font-mono pt-1 px-1">
              {timeLabels.map((l, i) => (
                <span key={i}>{l}</span>
              ))}
            </div>
          </div>

          {/* Legend Strip */}
          <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200">
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-sky-700">
                <span className="w-3 h-1 bg-sky-600" /> MAITRI (-28°C AVG)
              </span>
              <span className="flex items-center gap-1.5 text-blue-700">
                <span className="w-3 h-1 bg-blue-600" /> BHARATI (-25°C AVG)
              </span>
            </div>
          </div>
        </div>

        {/* GRAPH 2: Microgrid Power Generation Balance */}
        <div className="bg-white p-5 border border-slate-200 shadow-xs space-y-4 relative group">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">MICROGRID POWER OUTPUT (KW)</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-emerald-700 font-semibold uppercase">NOMINAL BUFFER</span>
              <button
                type="button"
                title="Fullscreen Graph"
                onClick={() => setFullscreenGraph('power')}
                className="p-1.5 text-slate-500 hover:text-sky-700 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* SVG Area Graph with Grid Lines */}
          <div className="bg-slate-50 p-4 border border-slate-200 relative">
            <svg viewBox="0 0 400 130" className="w-full h-36 overflow-visible">
              {/* Grid Lines */}
              <line x1="0" y1="20" x2="400" y2="20" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="55" x2="400" y2="55" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="90" x2="400" y2="90" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />

              {[0, 66, 133, 200, 266, 333, 400].map((x, i) => (
                <line key={i} x1={x} y1="0" x2={x} y2="110" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="2 2" />
              ))}

              <text x="5" y="18" fill="#64748b" fontSize="9" fontFamily="monospace">260 KW</text>
              <text x="5" y="53" fill="#64748b" fontSize="9" fontFamily="monospace">200 KW</text>
              <text x="5" y="88" fill="#64748b" fontSize="9" fontFamily="monospace">140 KW</text>

              {/* Bharati Power Path */}
              <path
                d={getSvgPath(powerData.bharatiGen, 400, 110, 100, 280)}
                fill="none"
                stroke="#d97706"
                strokeWidth="3"
                strokeLinecap="square"
              />
              {/* Maitri Power Path */}
              <path
                d={getSvgPath(powerData.maitriGen, 400, 110, 100, 280)}
                fill="none"
                stroke="#059669"
                strokeWidth="2.5"
                strokeDasharray="4 2"
                strokeLinecap="square"
              />
            </svg>

            <div className="flex justify-between text-[10px] text-slate-500 font-mono pt-1 px-1">
              {timeLabels.map((l, i) => (
                <span key={i}>{l}</span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200">
            <div className="flex items-center gap-4 font-semibold">
              <span className="flex items-center gap-1.5 text-amber-700">
                <span className="w-3 h-1 bg-amber-600" /> BHARATI (240 KW PEAK)
              </span>
              <span className="flex items-center gap-1.5 text-emerald-700">
                <span className="w-3 h-1 bg-emerald-600" /> MAITRI (185 KW PEAK)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* GRAPH 3: Full Width Katabatic Wind Speed Comparison */}
      <div className="bg-white p-5 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-teal-700" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">KATABATIC WIND GUST PROFILE (KM/H)</h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-slate-500 uppercase">7-DAY TELEMETRY LOG</span>
            <button
              type="button"
              title="Fullscreen Graph"
              onClick={() => setFullscreenGraph('wind')}
              className="p-1.5 text-slate-500 hover:text-sky-700 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-slate-50 p-4 border border-slate-200 relative">
          <svg viewBox="0 0 800 130" className="w-full h-36 overflow-visible">
            {/* Grid Lines */}
            <line x1="0" y1="20" x2="800" y2="20" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="0" y1="55" x2="800" y2="55" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="0" y1="90" x2="800" y2="90" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />

            {[0, 133, 266, 400, 533, 666, 800].map((x, i) => (
              <line key={i} x1={x} y1="0" x2={x} y2="110" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="2 2" />
            ))}

            <text x="5" y="18" fill="#64748b" fontSize="9" fontFamily="monospace">90 KM/H</text>
            <text x="5" y="53" fill="#64748b" fontSize="9" fontFamily="monospace">50 KM/H</text>
            <text x="5" y="88" fill="#64748b" fontSize="9" fontFamily="monospace">20 KM/H</text>

            {/* Maitri Wind Path */}
            <path
              d={getSvgPath(windData.maitri, 800, 110, 10, 100)}
              fill="none"
              stroke="#0d9488"
              strokeWidth="3"
              strokeLinecap="square"
            />
            {/* Bharati Wind Path */}
            <path
              d={getSvgPath(windData.bharati, 800, 110, 10, 100)}
              fill="none"
              stroke="#0891b2"
              strokeWidth="2.5"
              strokeDasharray="4 2"
              strokeLinecap="square"
            />
          </svg>

          <div className="flex justify-between text-[10px] text-slate-500 font-mono pt-1 px-1">
            {timeLabels.map((l, i) => (
              <span key={i}>{l}</span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200">
          <div className="flex items-center gap-4 font-semibold">
            <span className="flex items-center gap-1.5 text-teal-700">
              <span className="w-3 h-1 bg-teal-600" /> MAITRI GUSTS (SCHIRMACHER OASIS)
            </span>
            <span className="flex items-center gap-1.5 text-cyan-700">
              <span className="w-3 h-1 bg-cyan-600" /> BHARATI GUSTS (LARSEMANN HILLS)
            </span>
          </div>
        </div>
      </div>

      {/* FULLSCREEN MODAL VIEW */}
      {fullscreenGraph && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 p-6 flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 text-white">
            <div className="flex items-center gap-3">
              <Grid className="w-5 h-5 text-sky-400" />
              <div>
                <h2 className="text-lg font-bold uppercase tracking-wider">
                  {fullscreenGraph === 'thermal' && 'THERMAL GRADIENT COMPARISON (°C) — HIGH RESOLUTION GRID'}
                  {fullscreenGraph === 'power' && 'MICROGRID POWER GENERATION & LOAD BALANCE (KW)'}
                  {fullscreenGraph === 'wind' && 'KATABATIC WIND GUST PROFILE (KM/H) — 7-DAY HISTORY'}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">Expanded fullscreen telemetry grid inspection mode</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFullscreenGraph(null)}
              className="p-2 bg-slate-900 border border-slate-700 hover:border-sky-500 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Fullscreen High Resolution SVG Canvas */}
          <div className="flex-1 my-6 bg-slate-950 p-6 border border-slate-800 flex flex-col justify-center relative">
            <svg viewBox="0 0 1000 300" className="w-full h-full max-h-[500px] overflow-visible">
              {/* Fullscreen Grid Lines */}
              {[30, 90, 150, 210, 270].map((y, i) => (
                <line key={i} x1="0" y1={y} x2="1000" y2={y} stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
              ))}
              {[0, 166, 333, 500, 666, 833, 1000].map((x, i) => (
                <line key={i} x1={x} y1="0" x2={x} y2="280" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
              ))}

              {fullscreenGraph === 'thermal' && (
                <>
                  <path
                    d={getSvgPath(thermalData.maitri, 1000, 270, -40, -15)}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="4"
                  />
                  <path
                    d={getSvgPath(thermalData.bharati, 1000, 270, -40, -15)}
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="4"
                    strokeDasharray="6 3"
                  />
                </>
              )}

              {fullscreenGraph === 'power' && (
                <>
                  <path
                    d={getSvgPath(powerData.bharatiGen, 1000, 270, 100, 280)}
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="4"
                  />
                  <path
                    d={getSvgPath(powerData.maitriGen, 1000, 270, 100, 280)}
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="4"
                    strokeDasharray="6 3"
                  />
                </>
              )}

              {fullscreenGraph === 'wind' && (
                <>
                  <path
                    d={getSvgPath(windData.maitri, 1000, 270, 10, 100)}
                    fill="none"
                    stroke="#2dd4bf"
                    strokeWidth="4"
                  />
                  <path
                    d={getSvgPath(windData.bharati, 1000, 270, 10, 100)}
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="4"
                    strokeDasharray="6 3"
                  />
                </>
              )}
            </svg>

            <div className="flex justify-between text-xs text-slate-400 font-mono pt-4 border-t border-slate-800">
              {timeLabels.map((l, i) => (
                <span key={i}>{l}</span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800 pt-3">
            <span>PRESS ESC OR CLOSE BUTTON TO MINIMIZE VIEW</span>
            <button
              type="button"
              onClick={() => setFullscreenGraph(null)}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold uppercase tracking-wider cursor-pointer"
            >
              CLOSE FULLSCREEN GRID
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// User-Driven Minimal Interactive Simulations View (Sharp Pointy Light Mode Terminal Style)
export function SimulationsView() {
  const navigate = useNavigate();
  const [selectedStation, setSelectedStation] = useState<'maitri' | 'bharati'>('maitri');
  const [presetScenario, setPresetScenario] = useState<string>('Generator Failure');
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulationResult, setSimulationResult] = useState<SimulationResponse | null>(null);
  const [isSimGraphFullscreen, setIsSimGraphFullscreen] = useState<boolean>(false);

  // Minimal Interactive Control States
  const [genOutput, setGenOutput] = useState<number>(0);
  const [solarArray, setSolarArray] = useState<number>(50);
  const [hvacLoad, setHvacLoad] = useState<number>(100);
  const [ecoSaver, setEcoSaver] = useState<boolean>(false);

  const presets = [
    {
      id: 'Generator Failure',
      name: 'Generator Failure',
      icon: Zap,
      params: { generatorOutputPercent: 0, solarArrayPercent: 50, hvacLoadPercent: 100, ecoSaverProtocol: false }
    },
    {
      id: 'Power Failure',
      name: 'Total Power Failure',
      icon: ShieldAlert,
      params: { generatorOutputPercent: 0, solarArrayPercent: 0, hvacLoadPercent: 100, ecoSaverProtocol: false }
    },
    {
      id: 'Extreme Weather',
      name: 'Blizzard Stress',
      icon: Wind,
      params: { generatorOutputPercent: 100, solarArrayPercent: 20, hvacLoadPercent: 130, ecoSaverProtocol: false }
    },
    {
      id: 'Fuel Shortage',
      name: 'Fuel Conservation',
      icon: Flame,
      params: { generatorOutputPercent: 60, solarArrayPercent: 100, hvacLoadPercent: 80, ecoSaverProtocol: true }
    },
  ];

  // Run simulation against backend API
  const executeSimulation = useCallback(
    async (paramsPayload: SimulationParams) => {
      setIsSimulating(true);
      try {
        const res = await api.runSimulation(selectedStation, paramsPayload);
        setSimulationResult(res);
      } catch (err) {
        console.error('Simulation failed:', err);
      } finally {
        setIsSimulating(false);
      }
    },
    [selectedStation]
  );

  // Trigger simulation on station change
  useEffect(() => {
    executeSimulation({
      scenario: presetScenario,
      generatorOutputPercent: genOutput,
      solarArrayPercent: solarArray,
      hvacLoadPercent: hvacLoad,
      ecoSaverProtocol: ecoSaver,
    });
  }, [selectedStation]);

  // Select Preset Scenario
  const handleSelectPreset = (preset: typeof presets[0]) => {
    setPresetScenario(preset.name);
    setGenOutput(preset.params.generatorOutputPercent);
    setSolarArray(preset.params.solarArrayPercent);
    setHvacLoad(preset.params.hvacLoadPercent);
    setEcoSaver(preset.params.ecoSaverProtocol);

    executeSimulation({
      scenario: preset.name,
      ...preset.params,
    });
  };

  // Run Custom Slider Changes
  const handleSliderChange = (newGen: number, newSolar: number, newHvac: number, newEco: boolean) => {
    setGenOutput(newGen);
    setSolarArray(newSolar);
    setHvacLoad(newHvac);
    setEcoSaver(newEco);

    executeSimulation({
      scenario: 'Custom Settings',
      generatorOutputPercent: newGen,
      solarArrayPercent: newSolar,
      hvacLoadPercent: newHvac,
      ecoSaverProtocol: newEco,
    });
  };

  // Apply Alternative Option
  const handleApplyOption = (opt: AlternativeOption) => {
    const p = opt.params;
    setPresetScenario(opt.title);
    if (p.generatorOutputPercent !== undefined) setGenOutput(p.generatorOutputPercent);
    if (p.solarArrayPercent !== undefined) setSolarArray(p.solarArrayPercent);
    if (p.hvacLoadPercent !== undefined) setHvacLoad(p.hvacLoadPercent);
    if (p.ecoSaverProtocol !== undefined) setEcoSaver(p.ecoSaverProtocol);

    executeSimulation({
      scenario: opt.title,
      ...p,
    });
  };

  // SVG Curve Helper for Survival Graph
  const getCurvePath = (pts: number[], width: number, height: number, minVal: number, maxVal: number) => {
    if (!pts || pts.length === 0) return '';
    const range = maxVal - minVal || 1;
    const coords = pts.map((val, idx) => {
      const x = (idx / (pts.length - 1)) * width;
      const y = height - ((val - minVal) / range) * (height - 20) - 10;
      return { x, y };
    });

    return coords.reduce((acc, pt, i) => {
      if (i === 0) return `M ${pt.x},${pt.y}`;
      const prev = coords[i - 1];
      const cx1 = prev.x + (pt.x - prev.x) / 2;
      const cy1 = prev.y;
      const cx2 = prev.x + (pt.x - prev.x) / 2;
      const cy2 = pt.y;
      return `${acc} C ${cx1},${cy1} ${cx2},${cy2} ${pt.x},${pt.y}`;
    }, '');
  };

  const res = simulationResult?.result;
  const simHourLabels = ['0H', '4H', '8H', '12H', '16H', '20H', '24H'];

  return (
    <div className="space-y-5 pb-10 max-w-5xl mx-auto font-mono">
      {/* Top Navigation & Station Switcher */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 transition-colors cursor-pointer uppercase tracking-wider"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>[BACK TO TERMINAL HOME]</span>
        </button>

        {/* Station Switcher Pills */}
        <div className="flex items-center bg-slate-100 p-1 border border-slate-200 gap-1">
          <button
            type="button"
            onClick={() => setSelectedStation('maitri')}
            className={`px-3 py-1 text-xs font-bold transition-all cursor-pointer uppercase tracking-wider ${
              selectedStation === 'maitri'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200'
            }`}
          >
            MAITRI STATION
          </button>
          <button
            type="button"
            onClick={() => setSelectedStation('bharati')}
            className={`px-3 py-1 text-xs font-bold transition-all cursor-pointer uppercase tracking-wider ${
              selectedStation === 'bharati'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200'
            }`}
          >
            BHARATI STATION
          </button>
        </div>
      </div>

      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 uppercase tracking-tight">WHAT-IF SIMULATION ENGINE</h2>
        <p className="text-xs text-slate-600 mt-0.5">
          User-driven microgrid power, fuel reserve & thermal lifespan predictive simulation platform
        </p>
      </div>

      {/* Preset Scenario Selector Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {presets.map((preset) => {
          const Icon = preset.icon;
          const isActive = presetScenario === preset.name;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(preset)}
              className={`p-3 border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                isActive
                  ? 'border-sky-600 bg-sky-50 text-sky-800 font-bold shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-400 text-slate-700'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-sky-600' : 'text-slate-500'}`} />
              <span className="text-xs font-semibold uppercase">{preset.name}</span>
            </button>
          );
        })}
      </div>

      {/* Minimal Adjustments Sandbox Card */}
      <div className="bg-white p-5 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <span className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
            <Sliders className="w-4 h-4 text-sky-600" />
            ADJUST OPTION PARAMETERS
          </span>
          {isSimulating && (
            <span className="text-[11px] text-sky-700 font-semibold animate-pulse uppercase">[COMPUTING MATRIX...]</span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs">
          {/* Slider 1: Generator */}
          <div className="space-y-1.5">
            <div className="flex justify-between font-medium text-slate-700">
              <span>GENERATOR OUTPUT</span>
              <span className="font-bold text-sky-700">{genOutput}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="10"
              value={genOutput}
              onChange={(e) => handleSliderChange(Number(e.target.value), solarArray, hvacLoad, ecoSaver)}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>

          {/* Slider 2: Solar */}
          <div className="space-y-1.5">
            <div className="flex justify-between font-medium text-slate-700">
              <span>SOLAR ARRAY</span>
              <span className="font-bold text-sky-700">{solarArray}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="10"
              value={solarArray}
              onChange={(e) => handleSliderChange(genOutput, Number(e.target.value), hvacLoad, ecoSaver)}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>

          {/* Slider 3: HVAC Load */}
          <div className="space-y-1.5">
            <div className="flex justify-between font-medium text-slate-700">
              <span>HEATING LOAD</span>
              <span className="font-bold text-sky-700">{hvacLoad}%</span>
            </div>
            <input
              type="range"
              min="50"
              max="150"
              step="10"
              value={hvacLoad}
              onChange={(e) => handleSliderChange(genOutput, solarArray, Number(e.target.value), ecoSaver)}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Eco Toggle */}
        <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-700 uppercase">ECO-SAVER PROTOCOL (DIESEL CONSERVATION)</span>
          <input
            type="checkbox"
            checked={ecoSaver}
            onChange={(e) => handleSliderChange(genOutput, solarArray, hvacLoad, e.target.checked)}
            className="w-4 h-4 accent-sky-600 cursor-pointer"
          />
        </div>
      </div>

      {/* Lifespan Predictions Results & Survival Curve Grid Graph */}
      {res && (
        <div className="bg-white border border-slate-200 text-slate-900 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">
              PREDICTED SYSTEM LIFESPAN MATRIX
            </span>
            <span
              className={`px-2.5 py-0.5 border text-xs font-bold uppercase ${
                res.riskLevel === 'Critical'
                  ? 'bg-rose-50 border-rose-300 text-rose-800'
                  : res.riskLevel === 'High'
                  ? 'bg-amber-50 border-amber-300 text-amber-800'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-800'
              }`}
            >
              RISK LEVEL: {res.riskLevel}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Stat 1: Battery */}
            <div className="bg-slate-50 p-3.5 border border-slate-200">
              <span className="text-[11px] text-slate-500 block mb-1 uppercase">BATTERY DURATION</span>
              <span className="text-base font-bold text-amber-700">{res.backupDuration}</span>
            </div>

            {/* Stat 2: Fuel */}
            <div className="bg-slate-50 p-3.5 border border-slate-200">
              <span className="text-[11px] text-slate-500 block mb-1 uppercase">FUEL RESERVE</span>
              <span className="text-base font-bold text-emerald-700">{res.estFuelDays} DAYS</span>
            </div>

            {/* Stat 3: Temp */}
            <div className="bg-slate-50 p-3.5 border border-slate-200">
              <span className="text-[11px] text-slate-500 block mb-1 uppercase">THERMAL STABILITY</span>
              <span className="text-base font-bold text-sky-700">{res.projectedTempDrop}</span>
            </div>
          </div>

          {/* 24-Hour Lifespan Survival Curve Grid Graph */}
          {res.survivalCurve && res.survivalCurve.length > 0 && (
            <div className="bg-slate-50 p-4 border border-slate-200 space-y-2 relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase">
                  <LineChartIcon className="w-3.5 h-3.5 text-sky-600" />
                  24-HOUR SURVIVAL CURVE TRAJECTORY (GRID VIEW)
                </span>
                <div className="flex items-center gap-3 text-[10px]">
                  <span className="flex items-center gap-1 text-emerald-700 font-bold uppercase">
                    <span className="w-2.5 h-2.5 bg-emerald-600" /> BATTERY %
                  </span>
                  <span className="flex items-center gap-1 text-sky-700 font-bold uppercase">
                    <span className="w-2.5 h-2.5 bg-sky-600" /> HABITAT TEMP (°C)
                  </span>
                  <button
                    type="button"
                    title="Fullscreen Graph"
                    onClick={() => setIsSimGraphFullscreen(true)}
                    className="p-1 text-slate-500 hover:text-sky-700 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Grid Graph SVG */}
              <div className="relative pt-1">
                <svg viewBox="0 0 500 130" className="w-full h-32 overflow-visible">
                  {/* Horizontal Grid Lines */}
                  <line x1="0" y1="20" x2="500" y2="20" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="0" y1="55" x2="500" y2="55" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="0" y1="90" x2="500" y2="90" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Vertical Grid Lines */}
                  {[0, 83, 166, 250, 333, 416, 500].map((x, i) => (
                    <line key={i} x1={x} y1="0" x2={x} y2="110" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="2 2" />
                  ))}

                  {/* Y-Axis Labels */}
                  <text x="5" y="18" fill="#64748b" fontSize="9" fontFamily="monospace">100% / +25°C</text>
                  <text x="5" y="53" fill="#64748b" fontSize="9" fontFamily="monospace">50% / +10°C</text>
                  <text x="5" y="88" fill="#64748b" fontSize="9" fontFamily="monospace">0% / -10°C</text>

                  {/* Battery Curve */}
                  <path
                    d={getCurvePath(res.survivalCurve.map((p) => p.batteryPercent), 500, 110, 0, 100)}
                    fill="none"
                    stroke="#059669"
                    strokeWidth="3"
                    strokeLinecap="square"
                  />
                  {/* Temp Curve */}
                  <path
                    d={getCurvePath(res.survivalCurve.map((p) => p.indoorTemp), 500, 110, -30, 25)}
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="2.5"
                    strokeDasharray="4 2"
                    strokeLinecap="square"
                  />
                </svg>

                <div className="flex justify-between text-[10px] text-slate-500 font-mono pt-1">
                  {simHourLabels.map((l, i) => (
                    <span key={i}>{l}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Alternative Options */}
      {res?.alternativeOptions && res.alternativeOptions.length > 0 && (
        <div className="space-y-2 pt-1">
          <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">ALTERNATIVE OPTION STRATEGIES</span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {res.alternativeOptions.map((opt) => (
              <div
                key={opt.id}
                className="bg-white p-4 border border-slate-200 shadow-xs flex items-center justify-between gap-3"
              >
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase">{opt.title}</h4>
                  <p className="text-[11px] text-slate-600 mt-1">
                    BATTERY: <strong className="text-emerald-700">{opt.predictedBatteryHours}</strong> • FUEL: <strong className="text-sky-700">{opt.predictedFuelDays}</strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleApplyOption(opt)}
                  className="px-3 py-1.5 bg-slate-50 border border-slate-300 hover:border-sky-600 text-sky-700 font-bold text-xs uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
                >
                  APPLY
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Simulation Survival Curve Fullscreen Modal */}
      {isSimGraphFullscreen && res && res.survivalCurve && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 p-6 flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 text-white">
            <div className="flex items-center gap-3">
              <Grid className="w-5 h-5 text-sky-400" />
              <div>
                <h2 className="text-lg font-bold uppercase tracking-wider">
                  WHAT-IF SIMULATION 24-HOUR LIFESPAN SURVIVAL CURVE
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  SCENARIO: <span className="text-sky-300 font-bold">{res.scenario}</span> • BATTERY RESERVE & THERMAL TRAJECTORY
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsSimGraphFullscreen(false)}
              className="p-2 bg-slate-900 border border-slate-700 hover:border-sky-500 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 my-6 bg-slate-950 p-6 border border-slate-800 flex flex-col justify-center relative">
            <div className="flex items-center justify-between mb-2 text-xs text-slate-300 font-semibold uppercase">
              <span>Y-AXIS: BATTERY % (0-100%) & HABITAT TEMPERATURE (°C)</span>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="w-3 h-1 bg-emerald-400" /> BATTERY %
                </span>
                <span className="flex items-center gap-1.5 text-sky-400">
                  <span className="w-3 h-1 bg-sky-400" /> HABITAT TEMP (°C)
                </span>
              </div>
            </div>

            <svg viewBox="0 0 1000 300" className="w-full h-full max-h-[500px] overflow-visible">
              {[30, 90, 150, 210, 270].map((y, i) => (
                <line key={i} x1="0" y1={y} x2="1000" y2={y} stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
              ))}
              {[0, 166, 333, 500, 666, 833, 1000].map((x, i) => (
                <line key={i} x1={x} y1="0" x2={x} y2="280" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
              ))}

              <text x="10" y="25" fill="#64748b" fontSize="11" fontFamily="monospace">100% / +25°C</text>
              <text x="10" y="145" fill="#64748b" fontSize="11" fontFamily="monospace">50% / 0°C</text>
              <text x="10" y="265" fill="#64748b" fontSize="11" fontFamily="monospace">0% / -25°C</text>

              {/* Battery Path */}
              <path
                d={getCurvePath(res.survivalCurve.map((p) => p.batteryPercent), 1000, 270, 0, 100)}
                fill="none"
                stroke="#34d399"
                strokeWidth="4"
              />
              {/* Temp Path */}
              <path
                d={getCurvePath(res.survivalCurve.map((p) => p.indoorTemp), 1000, 270, -30, 25)}
                fill="none"
                stroke="#38bdf8"
                strokeWidth="4"
                strokeDasharray="6 3"
              />
            </svg>

            <div className="flex justify-between text-xs text-slate-400 font-mono pt-4 border-t border-slate-800">
              {['0H', '4H', '8H', '12H', '16H', '20H', '24H'].map((l, i) => (
                <span key={i}>{l}</span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800 pt-3">
            <span>PRESS ESC OR CLOSE BUTTON TO MINIMIZE VIEW</span>
            <button
              type="button"
              onClick={() => setIsSimGraphFullscreen(false)}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold uppercase tracking-wider cursor-pointer"
            >
              CLOSE FULLSCREEN VIEW
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Alerts View (Sharp Pointy Light Mode Terminal Style)
export function AlertsView() {
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState<StationAlert[]>(MOCK_ALERTS);

  useEffect(() => {
    let isMounted = true;
    api.getAlerts().then((data) => {
      if (isMounted && data) {
        setAlerts(data);
      }
    });
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="space-y-6 pb-12 font-mono">
      <button
        type="button"
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 transition-colors cursor-pointer uppercase tracking-wider"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>[BACK TO TERMINAL HOME]</span>
      </button>

      <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
        <div className="w-10 h-10 bg-slate-50 border border-slate-300 text-amber-600 flex items-center justify-center shrink-0">
          <BellRing className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 uppercase tracking-tight">STATION ALERTS & ADVISORIES</h2>
          <p className="text-xs text-slate-600 mt-0.5">Live operational warnings and telemetry logs across Maitri & Bharati</p>
        </div>
      </div>

      <div className="space-y-3">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="bg-white p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900 uppercase">{alert.stationName}</span>
                <span className="text-xs text-slate-500">• {alert.timestamp}</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 bg-slate-100 border border-slate-300 text-slate-700 uppercase">
                  {alert.category}
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-800">{alert.title}</h4>
              <p className="text-xs text-slate-600">{alert.message}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate(`/stations/${alert.stationId}`)}
              className="shrink-0 px-3 py-1.5 text-xs font-bold bg-slate-50 border border-slate-300 hover:border-sky-600 text-sky-700 uppercase tracking-wider cursor-pointer"
            >
              VIEW STATION
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Settings View (Sharp Pointy Light Mode Terminal Style)
export function SettingsView() {
  const navigate = useNavigate();
  return (
    <div className="space-y-6 pb-12 max-w-2xl font-mono">
      <button
        type="button"
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-800 transition-colors cursor-pointer uppercase tracking-wider"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>[BACK TO TERMINAL HOME]</span>
      </button>

      <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
        <div className="w-10 h-10 bg-slate-50 border border-slate-300 text-sky-700 flex items-center justify-center shrink-0">
          <Settings className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 uppercase tracking-tight">PLATFORM TERMINAL CONFIGURATION</h2>
          <p className="text-xs text-slate-600 mt-0.5">Satellite stream link parameters and telemetry display properties</p>
        </div>
      </div>

      <div className="bg-white p-6 border border-slate-200 shadow-xs space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div>
            <div className="text-xs font-bold text-slate-800 uppercase">TELEMETRY POLLING INTERVAL</div>
            <div className="text-[11px] text-slate-500">Frequency of satellite sensory packets from Maitri & Bharati</div>
          </div>
          <span className="text-xs font-bold px-3 py-1.5 bg-slate-50 border border-slate-300 text-sky-700 uppercase">
            1000 MS (LIVE STREAM)
          </span>
        </div>

        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div>
            <div className="text-xs font-bold text-slate-800 uppercase">TEMPERATURE METRIC SYSTEM</div>
            <div className="text-[11px] text-slate-500">Scientific standard thermal scale format</div>
          </div>
          <span className="text-xs font-bold px-3 py-1.5 bg-slate-50 border border-slate-300 text-sky-700 uppercase">
            CELSIUS (°C)
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-slate-800 uppercase">DISPLAY ARCHITECTURE</div>
            <div className="text-[11px] text-slate-500">High-contrast light mode polar telemetry UI</div>
          </div>
          <span className="text-xs font-bold px-3 py-1.5 bg-slate-50 border border-slate-300 text-emerald-700 uppercase">
            SHARP LIGHT POLAR (ACTIVE)
          </span>
        </div>
      </div>
    </div>
  );
}

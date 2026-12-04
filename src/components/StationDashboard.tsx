import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Zap,
  CloudSnow,
  Building2,
  Package,
  Calendar,
  Users,
  Gauge,
  Clock,
  BatteryCharging,
  Fuel,
  Compass,
  BarChart3,
  TrendingUp,
  Activity,
  LineChart,
  Maximize2,
  Grid,
  X,
  Radio,
} from 'lucide-react';
import { STATIONS } from '../data/mockData';
import { api, StationDashboardData } from '../api/client';
import DigitalTwinView from './DigitalTwinView';

// Helper SVG path builder for curve graphs
function buildCurvePath(data: number[], width: number, height: number, minVal: number, maxVal: number) {
  if (!data || data.length === 0) return '';
  const range = maxVal - minVal || 1;
  const pts = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * width;
    const y = height - ((val - minVal) / range) * (height - 12) - 6;
    return { x, y };
  });

  return pts.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x},${pt.y}`;
    const prev = pts[i - 1];
    const cx1 = prev.x + (pt.x - prev.x) / 2;
    const cy1 = prev.y;
    const cx2 = prev.x + (pt.x - prev.x) / 2;
    const cy2 = pt.y;
    return `${acc} C ${cx1},${cy1} ${cx2},${cy2} ${pt.x},${pt.y}`;
  }, '');
}

export default function StationDashboard() {
  const { stationId } = useParams<{ stationId: string }>();
  const navigate = useNavigate();

  // Normalize station ID to 'maitri' or 'bharati'
  const currentKey = (stationId?.toLowerCase() === 'bharati' ? 'bharati' : 'maitri') as 'maitri' | 'bharati';
  const [stationData, setStationData] = useState<StationDashboardData>(STATIONS[currentKey]);
  const [energyHistory, setEnergyHistory] = useState<Array<{ timeLabel: string; powerGenerationKw: number; powerConsumptionKw: number; batteryLevelPercent: number }>>([]);
  const [envHistory, setEnvHistory] = useState<Array<{ timeLabel: string; temperature: number; windSpeed: number; airPressureHpa: number }>>([]);
  const [activeGraphTab, setActiveGraphTab] = useState<'power' | 'weather'>('power');
  const [isDashboardGraphFullscreen, setIsDashboardGraphFullscreen] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    api.getStationDashboard(currentKey).then((data) => {
      if (isMounted) setStationData(data);
    });
    api.getEnergyHistory(currentKey).then((data) => {
      if (isMounted && data) setEnergyHistory(data);
    });
    api.getEnvironmentHistory(currentKey).then((data) => {
      if (isMounted && data) setEnvHistory(data);
    });
    return () => { isMounted = false; };
  }, [currentKey]);

  const station = stationData || STATIONS[currentKey];

  // Graph Data Arrays
  const genPoints = energyHistory.map((d) => d.powerGenerationKw);
  const loadPoints = energyHistory.map((d) => d.powerConsumptionKw);
  const tempPoints = envHistory.map((d) => d.temperature);
  const windPoints = envHistory.map((d) => d.windSpeed);
  const timeLabels = energyHistory.map((d) => d.timeLabel);

  return (
    <div className="space-y-8 pb-12 font-sans">
      {/* Station Dashboard Header - Sharp Pointy Minimal Light Mode Container */}
      <div
        id="station-dashboard-header"
        className="bg-white border border-slate-200 p-6 text-slate-900 shadow-xs"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-2">
            {/* Breadcrumb / Back Link */}
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-sky-700 hover:text-sky-800 transition-colors group cursor-pointer uppercase"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
              <span>[BACK TO TERMINAL HOME]</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight uppercase font-mono">
                {station.name}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-600">
              <span className="flex items-center gap-1 font-semibold text-slate-800">
                <MapPin className="w-3.5 h-3.5 text-sky-600" />
                {station.region} — {station.coordinates}
              </span>
              <span className="flex items-center gap-1 text-slate-500">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {station.lastPing}
              </span>
            </div>
          </div>

          {/* Quick Switcher Between Stations */}
          <div className="flex items-center gap-2 font-mono">
            <Link
              to="/stations/maitri"
              className={`px-3.5 py-2 text-xs font-bold uppercase transition-all cursor-pointer border ${currentKey === 'maitri'
                  ? 'bg-sky-600 text-white border-sky-700'
                  : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200 hover:text-slate-900'
                }`}
            >
              MAITRI STATION
            </Link>
            <Link
              to="/stations/bharati"
              className={`px-3.5 py-2 text-xs font-bold uppercase transition-all cursor-pointer border ${currentKey === 'bharati'
                  ? 'bg-sky-600 text-white border-sky-700'
                  : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200 hover:text-slate-900'
                }`}
            >
              BHARATI STATION
            </Link>
          </div>
        </div>

        {/* Quick Facts Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 font-mono">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-slate-50 border border-slate-300 text-sky-700 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] text-slate-500 font-bold uppercase">Crew Present</span>
              <span className="text-xs font-bold text-slate-900">{station.crewCount} Scientists</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-slate-50 border border-slate-300 text-sky-700 flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] text-slate-500 font-bold uppercase">Commissioned</span>
              <span className="text-xs font-bold text-slate-900">Year {station.commissionedYear}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-slate-50 border border-slate-300 text-sky-700 flex items-center justify-center shrink-0">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] text-slate-500 font-bold uppercase">Elevation</span>
              <span className="text-xs font-bold text-slate-900">{station.elevation}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-slate-50 border border-slate-300 text-sky-700 flex items-center justify-center shrink-0">
              <Radio className="w-4 h-4" />
            </div>
            <div>
              <span className="block text-[10px] text-slate-500 font-bold uppercase">Telemetry Uplink</span>
              <span className="text-xs font-bold text-slate-900">{station.infrastructure.satelliteUplinkMbps} Mbps (ISRO)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Four Main Cards with Integrated Telemetry Graphs (Light Mode) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. ENERGY CARD WITH POWER GRAPH */}
        <div
          id="station-card-energy"
          className="bg-white border border-slate-200 p-6 space-y-5 text-slate-900 shadow-xs"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-amber-50 border border-amber-300 text-amber-600 flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider">
                  Energy Systems
                </h3>
                <p className="text-xs text-slate-500">
                  Microgrid generation & thermal recovery
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-300 uppercase">
              GRID STABLE
            </span>
          </div>

          {/* Primary stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-3 border border-slate-200 font-mono">
              <span className="text-[10px] text-slate-500 block mb-1 uppercase">Power Generation</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-slate-900">
                  {station.energy.powerGenerationKw}
                </span>
                <span className="text-xs text-slate-500">kW</span>
              </div>
              <span className="text-[10px] text-emerald-700 font-bold block mt-1">
                +{station.energy.solarGenerationKw} kW Solar
              </span>
            </div>

            <div className="bg-slate-50 p-3 border border-slate-200 font-mono">
              <span className="text-[10px] text-slate-500 block mb-1 uppercase">Current Load</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-slate-900">
                  {station.energy.powerConsumptionKw}
                </span>
                <span className="text-xs text-slate-500">kW</span>
              </div>
              <span className="text-[10px] text-slate-600 font-bold block mt-1">
                Surplus: +{station.energy.powerGenerationKw - station.energy.powerConsumptionKw} kW
              </span>
            </div>
          </div>

          {/* Visual SVG Area Graph: 24h Power Generation vs Consumption */}
          <div className="bg-slate-50 p-3.5 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-800">
              <span className="flex items-center gap-1.5 uppercase">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                24h Generation vs Load Trend
              </span>
              <div className="flex items-center gap-3 text-[10px]">
                <span className="flex items-center gap-1 text-emerald-700 font-bold">
                  <span className="w-2 h-2 bg-emerald-600" /> Generation
                </span>
                <span className="flex items-center gap-1 text-amber-700 font-bold">
                  <span className="w-2 h-2 bg-amber-500" /> Consumption
                </span>
              </div>
            </div>

            {/* SVG Visual Graph */}
            <div className="relative pt-2">
              <svg viewBox="0 0 300 70" className="w-full h-20 overflow-visible">
                <defs>
                  <linearGradient id="genGradLight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <path
                  d={`${buildCurvePath(genPoints, 300, 70, 100, 300)} L 300,70 L 0,70 Z`}
                  fill="url(#genGradLight)"
                />
                <path
                  d={buildCurvePath(genPoints, 300, 70, 100, 300)}
                  fill="none"
                  stroke="#059669"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                />
                <path
                  d={buildCurvePath(loadPoints, 300, 70, 100, 300)}
                  fill="none"
                  stroke="#d97706"
                  strokeWidth="2"
                  strokeDasharray="4 2"
                  strokeLinecap="square"
                />
              </svg>
              <div className="flex justify-between text-[9px] text-slate-500 font-mono pt-1">
                {timeLabels.map((l, i) => (
                  <span key={i}>{l}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Progress Bars */}
          <div className="space-y-3 pt-1 font-mono">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-semibold flex items-center gap-1">
                  <Gauge className="w-3.5 h-3.5 text-slate-500" /> Generator Load
                </span>
                <span className="font-bold text-slate-900">{station.energy.generatorLoadPercent}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 border border-slate-300">
                <div
                  className="bg-amber-500 h-full"
                  style={{ width: `${station.energy.generatorLoadPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-600 font-semibold flex items-center gap-1">
                  <BatteryCharging className="w-3.5 h-3.5 text-emerald-600" /> Battery Bank Reserve
                </span>
                <span className="font-bold text-slate-900">{station.energy.batteryLevelPercent}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2 border border-slate-300">
                <div
                  className="bg-emerald-600 h-full"
                  style={{ width: `${station.energy.batteryLevelPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 2. ENVIRONMENT CARD WITH WEATHER GRAPH */}
        <div
          id="station-card-environment"
          className="bg-white border border-slate-200 p-6 space-y-5 text-slate-900 shadow-xs"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-sky-50 border border-sky-300 text-sky-600 flex items-center justify-center">
                <CloudSnow className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider">
                  Environmental Data
                </h3>
                <p className="text-xs text-slate-500">
                  Meteorological and atmospheric telemetry
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-sky-50 text-sky-800 border border-sky-300 uppercase">
              CLEAR POLAR SKIES
            </span>
          </div>

          {/* Primary stats */}
          <div className="grid grid-cols-2 gap-4 font-mono">
            <div className="bg-slate-50 p-3 border border-slate-200">
              <span className="text-[10px] text-slate-500 block mb-1 uppercase">Ambient Temperature</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-slate-900">
                  {station.environment.temperature}°C
                </span>
              </div>
              <span className="text-[10px] text-sky-700 font-bold block mt-1">
                Wind chill: {station.environment.windChill}°C
              </span>
            </div>

            <div className="bg-slate-50 p-3 border border-slate-200">
              <span className="text-[10px] text-slate-500 block mb-1 uppercase">Wind Speed</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-slate-900">
                  {station.environment.windSpeed}
                </span>
                <span className="text-xs text-slate-500">km/h</span>
              </div>
              <span className="text-[10px] text-slate-600 block mt-1">
                Direction: {station.windDirection}
              </span>
            </div>
          </div>

          {/* Visual SVG Line Graph */}
          <div className="bg-slate-50 p-3.5 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-800">
              <span className="flex items-center gap-1.5 uppercase">
                <LineChart className="w-3.5 h-3.5 text-sky-600" />
                24h Temp & Wind Profile Graph
              </span>
              <div className="flex items-center gap-3 text-[10px]">
                <span className="flex items-center gap-1 text-sky-700 font-bold">
                  <span className="w-2 h-2 bg-sky-600" /> Temp (°C)
                </span>
                <span className="flex items-center gap-1 text-teal-700 font-bold">
                  <span className="w-2 h-2 bg-teal-600" /> Wind (km/h)
                </span>
              </div>
            </div>

            <div className="relative pt-2">
              <svg viewBox="0 0 300 70" className="w-full h-20 overflow-visible">
                <path
                  d={buildCurvePath(tempPoints, 300, 70, -35, -15)}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="2.5"
                  strokeLinecap="square"
                />
                <path
                  d={buildCurvePath(windPoints, 300, 70, 20, 60)}
                  fill="none"
                  stroke="#0d9488"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                  strokeLinecap="square"
                />
              </svg>
              <div className="flex justify-between text-[9px] text-slate-500 font-mono pt-1">
                {timeLabels.map((l, i) => (
                  <span key={i}>{l}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2 bg-slate-50 border border-slate-200 flex items-center justify-between">
              <span className="text-slate-500">Pressure</span>
              <span className="font-bold text-slate-900">{station.environment.airPressureHpa} hPa</span>
            </div>
            <div className="p-2 bg-slate-50 border border-slate-200 flex items-center justify-between">
              <span className="text-slate-500">Humidity</span>
              <span className="font-bold text-slate-900">{station.environment.humidityPercent}%</span>
            </div>
          </div>
        </div>

        {/* 3. INFRASTRUCTURE CARD WITH SUBSYSTEM HEALTH BAR GRAPH */}
        <div
          id="station-card-infrastructure"
          className="bg-white border border-slate-200 p-6 space-y-5 text-slate-900 shadow-xs"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-indigo-50 border border-indigo-300 text-indigo-600 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider">
                  Infrastructure
                </h3>
                <p className="text-xs text-slate-500">
                  Life support, HVAC & habitat safety
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-300 uppercase">
              {station.infrastructure.overallHealthPercent}% HEALTH
            </span>
          </div>

          {/* Primary stats */}
          <div className="grid grid-cols-2 gap-4 font-mono">
            <div className="bg-slate-50 p-3 border border-slate-200">
              <span className="text-[10px] text-slate-500 block mb-1 uppercase">Habitat Temp</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-slate-900">
                  +{station.infrastructure.indoorTemp}°C
                </span>
              </div>
              <span className="text-[10px] text-emerald-700 font-bold block mt-1">
                HVAC: Nominal
              </span>
            </div>

            <div className="bg-slate-50 p-3 border border-slate-200">
              <span className="text-[10px] text-slate-500 block mb-1 uppercase">Water Treatment</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-slate-900">
                  {station.infrastructure.waterTreatmentCapacityLpd.toLocaleString()}
                </span>
                <span className="text-xs text-slate-500">L/d</span>
              </div>
              <span className="text-[10px] text-sky-700 font-bold block mt-1">
                Priyadarshini Intake
              </span>
            </div>
          </div>

          {/* Subsystem Health Visual Bar Graph */}
          <div className="bg-slate-50 p-3.5 border border-slate-200 space-y-2.5 font-mono">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span className="flex items-center gap-1.5 uppercase">
                <BarChart3 className="w-3.5 h-3.5 text-indigo-600" />
                Subsystem Health Breakdown
              </span>
              <span className="text-[10px] text-slate-500">AUDIT</span>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-slate-600">Life Support & Air Scrubbers</span>
                  <span className="font-bold text-emerald-700">98% Health</span>
                </div>
                <div className="w-full bg-slate-200 h-2 border border-slate-300">
                  <div className="bg-emerald-600 h-full" style={{ width: '98%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-slate-600">Central Thermal Tracing</span>
                  <span className="font-bold text-sky-700">95% Health</span>
                </div>
                <div className="w-full bg-slate-200 h-2 border border-slate-300">
                  <div className="bg-sky-600 h-full" style={{ width: '95%' }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-slate-600">ISRO Satellite Uplink Transponder</span>
                  <span className="font-bold text-indigo-700">99% Health</span>
                </div>
                <div className="w-full bg-slate-200 h-2 border border-slate-300">
                  <div className="bg-indigo-600 h-full" style={{ width: '99%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. LOGISTICS CARD WITH SUPPLY DAYS GAUGE GRAPH */}
        <div
          id="station-card-logistics"
          className="bg-white border border-slate-200 p-6 space-y-5 text-slate-900 shadow-xs"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-indigo-50 border border-indigo-300 text-indigo-600 flex items-center justify-center">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider">
                  Logistics & Supplies
                </h3>
                <p className="text-xs text-slate-500">
                  Fuel reserves, rations & mission inventory
                </p>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-indigo-50 text-indigo-800 border border-indigo-300 uppercase">
              FULLY STOCKED
            </span>
          </div>

          {/* Primary stats */}
          <div className="grid grid-cols-2 gap-4 font-mono">
            <div className="bg-slate-50 p-3 border border-slate-200">
              <span className="text-[10px] text-slate-500 block mb-1 uppercase">Fuel Reserve</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-slate-900">
                  {station.logistics.fuelReserveDays}
                </span>
                <span className="text-xs text-slate-500">Days</span>
              </div>
              <span className="text-[10px] text-slate-600 block mt-1">
                {station.logistics.fuelLevelLiters.toLocaleString()} L Turbine
              </span>
            </div>

            <div className="bg-slate-50 p-3 border border-slate-200">
              <span className="text-[10px] text-slate-500 block mb-1 uppercase">Food Rations</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-slate-900">
                  {station.logistics.foodRationDays}
                </span>
                <span className="text-xs text-slate-500">Days</span>
              </div>
              <span className="text-[10px] text-emerald-700 font-bold block mt-1">
                Cold stores nominal
              </span>
            </div>
          </div>

          {/* Supply Duration Visual Gauge Bar Graph */}
          <div className="bg-slate-50 p-3.5 border border-slate-200 space-y-2.5 font-mono">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span className="flex items-center gap-1.5 uppercase">
                <Activity className="w-3.5 h-3.5 text-indigo-600" />
                Reserves Capacity & Lifespan
              </span>
              <span className="text-[10px] text-indigo-700 font-bold">TARGET: 365 DAYS</span>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-slate-600">Aviation Fuel Reserve</span>
                  <span className="font-bold text-slate-900">{station.logistics.fuelReserveDays} Days (88%)</span>
                </div>
                <div className="w-full bg-slate-200 h-2 border border-slate-300">
                  <div
                    className="bg-indigo-600 h-full"
                    style={{ width: `${Math.min(100, (station.logistics.fuelReserveDays / 365) * 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] mb-1">
                  <span className="text-slate-600">Scientific Crew Rations</span>
                  <span className="font-bold text-slate-900">{station.logistics.foodRationDays} Days (100%)</span>
                </div>
                <div className="w-full bg-slate-200 h-2 border border-slate-300">
                  <div
                    className="bg-emerald-600 h-full"
                    style={{ width: `${Math.min(100, (station.logistics.foodRationDays / 365) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Telemetry Trends Graph Section */}
      <div className="bg-white p-6 border border-slate-200 shadow-xs space-y-4 font-mono">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 uppercase tracking-tight">
              <BarChart3 className="w-5 h-5 text-sky-600" />
              Live Telemetry Trends & Historical Visualizer
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              24-Hour continuous time-series telemetry recorded across {station.name} microgrid
            </p>
          </div>

          {/* Graph Selector Pills */}
          <div className="flex items-center bg-slate-100 p-1 border border-slate-200 gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setActiveGraphTab('power')}
              className={`px-3 py-1.5 text-xs font-bold uppercase transition-all cursor-pointer ${activeGraphTab === 'power'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              POWER GRID (KW)
            </button>
            <button
              type="button"
              onClick={() => setActiveGraphTab('weather')}
              className={`px-3 py-1.5 text-xs font-bold uppercase transition-all cursor-pointer ${activeGraphTab === 'weather'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              POLAR WEATHER (°C)
            </button>
          </div>
        </div>

        {/* Visual SVG Graph Box */}
        <div className="bg-slate-900 text-white p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-sky-400 uppercase tracking-wider">
              {activeGraphTab === 'power' ? '24-Hour Microgrid Power Curve' : '24-Hour Atmospheric Temperature Curve'}
            </span>
            <div className="flex items-center gap-3">
              <span className="text-slate-400 font-mono text-[11px] hidden sm:inline">
                Sampling rate: 1000ms • GSAT-8
              </span>
              <button
                type="button"
                title="Fullscreen Graph"
                onClick={() => setIsDashboardGraphFullscreen(true)}
                className="p-1 text-slate-400 hover:text-sky-400 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="relative pt-4 pb-2">
            <svg viewBox="0 0 500 120" className="w-full h-36 overflow-visible">
              <defs>
                <linearGradient id="mainGradDark" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="0" y1="20" x2="500" y2="20" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="55" x2="500" y2="55" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="90" x2="500" y2="90" stroke="#334155" strokeWidth="1" strokeDasharray="3 3" />

              {[0, 83, 166, 250, 333, 416, 500].map((x, i) => (
                <line key={i} x1={x} y1="0" x2={x} y2="110" stroke="#1e293b" strokeWidth="1" strokeDasharray="2 2" />
              ))}

              {activeGraphTab === 'power' ? (
                <>
                  <path
                    d={`${buildCurvePath(genPoints, 500, 120, 100, 300)} L 500,120 L 0,120 Z`}
                    fill="url(#mainGradDark)"
                  />
                  <path
                    d={buildCurvePath(genPoints, 500, 120, 100, 300)}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="3"
                    strokeLinecap="square"
                  />
                  <path
                    d={buildCurvePath(loadPoints, 500, 120, 100, 300)}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="2.5"
                    strokeDasharray="5 3"
                    strokeLinecap="square"
                  />
                </>
              ) : (
                <>
                  <path
                    d={`${buildCurvePath(tempPoints, 500, 120, -35, -15)} L 500,120 L 0,120 Z`}
                    fill="url(#mainGradDark)"
                  />
                  <path
                    d={buildCurvePath(tempPoints, 500, 120, -35, -15)}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="3"
                    strokeLinecap="square"
                  />
                </>
              )}
            </svg>
            <div className="flex justify-between text-[11px] text-slate-400 font-mono pt-2 border-t border-slate-800">
              {timeLabels.map((l, i) => (
                <span key={i}>{l}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Station Telemetry Fullscreen Modal */}
      {isDashboardGraphFullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 p-6 flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 text-white">
            <div className="flex items-center gap-3">
              <Grid className="w-5 h-5 text-sky-400" />
              <div>
                <h2 className="text-lg font-bold uppercase tracking-wider">
                  {station.name} — LIVE 24-HOUR TELEMETRY GRID INSPECTION
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  SHOWING: <span className="text-sky-300 font-bold">{activeGraphTab === 'power' ? 'MICROGRID GENERATION & CONSUMPTION (KW)' : 'ATMOSPHERIC TEMPERATURE PROFILE (°C)'}</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsDashboardGraphFullscreen(false)}
              className="p-2 bg-slate-900 border border-slate-700 hover:border-sky-500 text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 my-6 bg-slate-950 p-6 border border-slate-800 flex flex-col justify-center relative">
            <svg viewBox="0 0 1000 300" className="w-full h-full max-h-[500px] overflow-visible">
              {[30, 90, 150, 210, 270].map((y, i) => (
                <line key={i} x1="0" y1={y} x2="1000" y2={y} stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
              ))}
              {[0, 166, 333, 500, 666, 833, 1000].map((x, i) => (
                <line key={i} x1={x} y1="0" x2={x} y2="280" stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
              ))}

              {activeGraphTab === 'power' ? (
                <>
                  <path
                    d={buildCurvePath(genPoints, 1000, 270, 100, 300)}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="4"
                  />
                  <path
                    d={buildCurvePath(loadPoints, 1000, 270, 100, 300)}
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="4"
                    strokeDasharray="6 3"
                  />
                </>
              ) : (
                <path
                  d={buildCurvePath(tempPoints, 1000, 270, -35, -15)}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="4"
                />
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
              onClick={() => setIsDashboardGraphFullscreen(false)}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold uppercase tracking-wider cursor-pointer"
            >
              CLOSE FULLSCREEN VIEW
            </button>
          </div>
        </div>
      )}

      {/* Digital Twin 2D Representation Section */}
      <div className="pt-2">
        <DigitalTwinView station={station} />
      </div>
    </div>
  );
}

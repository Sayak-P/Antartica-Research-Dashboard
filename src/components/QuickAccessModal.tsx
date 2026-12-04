import { X, Zap, CloudSnow, Package, Bell, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { QuickAccessItem } from '../types';
import { STATIONS, MOCK_ALERTS } from '../data/mockData';

interface QuickAccessModalProps {
  item: QuickAccessItem | null;
  onClose: () => void;
}

export default function QuickAccessModal({ item, onClose }: QuickAccessModalProps) {
  const navigate = useNavigate();

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-md animate-in fade-in duration-200">
      <div
        id="quick-access-modal"
        className="bg-white border border-slate-300 shadow-2xl max-w-xl w-full p-6 relative text-slate-900"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-slate-100 border border-slate-300 flex items-center justify-center">
              {item.iconName === 'Zap' && <Zap className="w-5 h-5 text-amber-600" />}
              {item.iconName === 'CloudSnow' && <CloudSnow className="w-5 h-5 text-sky-600" />}
              {item.iconName === 'Package' && <Package className="w-5 h-5 text-indigo-600" />}
              {item.iconName === 'Bell' && <Bell className="w-5 h-5 text-rose-600" />}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 uppercase font-mono tracking-wider">{item.title} Overview</h3>
              <p className="text-xs text-slate-600">{item.description}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 border border-slate-300 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Comparison between Maitri and Bharati */}
        <div className="py-5 space-y-4">
          {item.category === 'alerts' ? (
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
                Active Station Advisories
              </span>
              {MOCK_ALERTS.map((alert) => (
                <div key={alert.id} className="p-3 bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between text-xs mb-1 font-mono">
                    <span className="font-bold text-sky-700 uppercase">{alert.stationName}</span>
                    <span className="text-slate-500">{alert.timestamp}</span>
                  </div>
                  <div className="text-xs font-bold text-slate-800">{alert.title}</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">{alert.message}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Maitri Snapshot */}
              <div className="bg-slate-50 p-4 border border-slate-200">
                <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs font-mono uppercase">{STATIONS.maitri.name}</h4>
                  <span className="text-[10px] text-emerald-700 font-mono font-bold">ONLINE</span>
                </div>
                {item.category === 'energy' && (
                  <div className="text-xs space-y-1.5 text-slate-600 font-mono">
                    <div>Gen: <strong className="text-slate-900">{STATIONS.maitri.energy.powerGenerationKw} kW</strong></div>
                    <div>Load: <strong className="text-slate-900">{STATIONS.maitri.energy.powerConsumptionKw} kW</strong></div>
                    <div>Battery: <strong className="text-slate-900">{STATIONS.maitri.energy.batteryLevelPercent}%</strong></div>
                  </div>
                )}
                {item.category === 'environment' && (
                  <div className="text-xs space-y-1.5 text-slate-600 font-mono">
                    <div>Temp: <strong className="text-slate-900">{STATIONS.maitri.environment.temperature}°C</strong></div>
                    <div>Wind: <strong className="text-slate-900">{STATIONS.maitri.environment.windSpeed} km/h</strong></div>
                    <div>Pressure: <strong className="text-slate-900">{STATIONS.maitri.environment.airPressureHpa} hPa</strong></div>
                  </div>
                )}
                {item.category === 'logistics' && (
                  <div className="text-xs space-y-1.5 text-slate-600 font-mono">
                    <div>Fuel: <strong className="text-slate-900">{STATIONS.maitri.logistics.fuelReserveDays} days</strong></div>
                    <div>Food: <strong className="text-slate-900">{STATIONS.maitri.logistics.foodRationDays} days</strong></div>
                    <div>Resupply: <strong className="text-slate-900">{STATIONS.maitri.logistics.nextResupplyDate}</strong></div>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/stations/maitri');
                  }}
                  className="mt-4 w-full py-1.5 px-3 bg-sky-600 hover:bg-sky-700 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1 border border-sky-700 cursor-pointer"
                >
                  <span>MAITRI DASHBOARD</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              {/* Bharati Snapshot */}
              <div className="bg-slate-50 p-4 border border-slate-200">
                <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs font-mono uppercase">{STATIONS.bharati.name}</h4>
                  <span className="text-[10px] text-emerald-700 font-mono font-bold">ONLINE</span>
                </div>
                {item.category === 'energy' && (
                  <div className="text-xs space-y-1.5 text-slate-600 font-mono">
                    <div>Gen: <strong className="text-slate-900">{STATIONS.bharati.energy.powerGenerationKw} kW</strong></div>
                    <div>Load: <strong className="text-slate-900">{STATIONS.bharati.energy.powerConsumptionKw} kW</strong></div>
                    <div>Battery: <strong className="text-slate-900">{STATIONS.bharati.energy.batteryLevelPercent}%</strong></div>
                  </div>
                )}
                {item.category === 'environment' && (
                  <div className="text-xs space-y-1.5 text-slate-600 font-mono">
                    <div>Temp: <strong className="text-slate-900">{STATIONS.bharati.environment.temperature}°C</strong></div>
                    <div>Wind: <strong className="text-slate-900">{STATIONS.bharati.environment.windSpeed} km/h</strong></div>
                    <div>Pressure: <strong className="text-slate-900">{STATIONS.bharati.environment.airPressureHpa} hPa</strong></div>
                  </div>
                )}
                {item.category === 'logistics' && (
                  <div className="text-xs space-y-1.5 text-slate-600 font-mono">
                    <div>Fuel: <strong className="text-slate-900">{STATIONS.bharati.logistics.fuelReserveDays} days</strong></div>
                    <div>Food: <strong className="text-slate-900">{STATIONS.bharati.logistics.foodRationDays} days</strong></div>
                    <div>Resupply: <strong className="text-slate-900">{STATIONS.bharati.logistics.nextResupplyDate}</strong></div>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/stations/bharati');
                  }}
                  className="mt-4 w-full py-1.5 px-3 bg-sky-600 hover:bg-sky-700 text-white font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1 border border-sky-700 cursor-pointer"
                >
                  <span>BHARATI DASHBOARD</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-xs font-mono font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 cursor-pointer uppercase"
          >
            CLOSE
          </button>
        </div>
      </div>
    </div>
  );
}

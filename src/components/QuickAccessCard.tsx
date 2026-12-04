import { Key } from 'react';
import { Zap, CloudSnow, Package, Bell, ArrowRight } from 'lucide-react';
import { QuickAccessItem } from '../types';

interface QuickAccessCardProps {
  key?: Key;
  item: QuickAccessItem;
  onClick?: (item: QuickAccessItem) => void;
}

export default function QuickAccessCard({ item, onClick }: QuickAccessCardProps) {
  const getIcon = (name: QuickAccessItem['iconName']) => {
    switch (name) {
      case 'Zap':
        return <Zap className="w-5 h-5 text-amber-600" />;
      case 'CloudSnow':
        return <CloudSnow className="w-5 h-5 text-sky-600" />;
      case 'Package':
        return <Package className="w-5 h-5 text-indigo-600" />;
      case 'Bell':
        return <Bell className="w-5 h-5 text-rose-600" />;
      default:
        return <Zap className="w-5 h-5 text-sky-600" />;
    }
  };

  const getIconBg = (name: QuickAccessItem['iconName']) => {
    switch (name) {
      case 'Zap':
        return 'bg-amber-50 border-amber-300';
      case 'CloudSnow':
        return 'bg-sky-50 border-sky-300';
      case 'Package':
        return 'bg-indigo-50 border-indigo-300';
      case 'Bell':
        return 'bg-rose-50 border-rose-300';
      default:
        return 'bg-sky-50 border-sky-300';
    }
  };

  return (
    <div
      id={`quick-access-${item.id}`}
      onClick={() => onClick?.(item)}
      className="group relative bg-white border border-slate-200 p-5 hover:border-sky-500 shadow-xs transition-all duration-200 cursor-pointer flex flex-col justify-between"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick?.(item);
        }
      }}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div
            className={`w-10 h-10 flex items-center justify-center border ${getIconBg(
              item.iconName
            )}`}
          >
            {getIcon(item.iconName)}
          </div>
          <div className="w-8 h-8 bg-slate-100 border border-slate-300 flex items-center justify-center text-slate-500 group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-700 transition-colors">
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <h3 className="text-base font-bold text-slate-900 tracking-tight uppercase font-mono mb-1 group-hover:text-sky-700 transition-colors">
          {item.title}
        </h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          {item.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-mono group-hover:text-sky-700">
        <span className="font-bold">TELEMETRY VIEW</span>
        <span>→</span>
      </div>
    </div>
  );
}

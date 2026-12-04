import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { StationData } from '../types';

interface StationCardProps {
  station: StationData;
}

export default function StationCard({ station }: StationCardProps) {
  const navigate = useNavigate();

  return (
    <div
      id={`station-card-${station.id}`}
      className="group relative bg-white border border-slate-200 hover:border-sky-500 shadow-xs transition-all duration-300 flex flex-col"
    >
      {/* Image container */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-100 border-b border-slate-200">
        <img
          src={station.image}
          alt={station.name}
          referrerPolicy="no-referrer"
          onError={(e) => {
            if (station.id === 'bharati') {
              (e.currentTarget as HTMLImageElement).src = 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Bharati_permanent_Antarctic_research_station.jpg';
            }
          }}
          className="w-full h-full object-cover brightness-95 group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />

        {/* Top badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono font-bold bg-white/90 text-sky-800 border border-slate-300 uppercase">
            <Compass className="w-3.5 h-3.5 text-sky-600" />
            <span>{station.region}</span>
          </span>
        </div>

        {/* Name overlay on bottom of image */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-extrabold text-white tracking-tight uppercase font-mono drop-shadow-sm">
            {station.name}
          </h3>
          <p className="text-xs text-slate-200 font-mono mt-0.5 font-medium">
            {station.coordinates}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4 text-slate-700">
        <p className="text-xs leading-relaxed text-slate-600 line-clamp-3">
          {station.description}
        </p>

        {/* Action Button */}
        <div className="pt-2">
          <button
            id={`btn-view-${station.id}`}
            type="button"
            onClick={() => navigate(`/stations/${station.id}`)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer border border-sky-700"
          >
            <span>VIEW STATION</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}

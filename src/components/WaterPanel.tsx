import { Droplets, Dumbbell } from 'lucide-react';

const BASE_ML_PER_KG = 35;
const ML_PER_SESSION = 500;

export function calcWaterIntakeLiters(weightKg: number, sessions: number) {
  return (weightKg * BASE_ML_PER_KG + sessions * ML_PER_SESSION) / 1000;
}

interface WaterPanelProps {
  weight: string;
  sessions: string;
  onWeightChange: (v: string) => void;
  onSessionsChange: (v: string) => void;
}

export default function WaterPanel({
  weight,
  sessions,
  onWeightChange,
  onSessionsChange,
}: WaterPanelProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <span className="w-11 h-11 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
          <Droplets className="w-5 h-5" />
        </span>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Daily Water Intake</h2>
          <p className="text-sm text-slate-500">Stay hydrated based on your body and activity level</p>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Weight (kilograms)</label>
          <input
            type="number"
            min="0"
            value={weight}
            onChange={(e) => onWeightChange(e.target.value)}
            placeholder="e.g. 70"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Exercise sessions per day
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onSessionsChange(String(Math.max((parseInt(sessions, 10) || 0) - 1, 0)))}
              className="w-11 h-11 shrink-0 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 text-xl font-medium hover:bg-slate-100 hover:text-slate-900 transition-colors duration-200"
              aria-label="Decrease sessions"
            >
              −
            </button>
            <input
              type="number"
              min="0"
              value={sessions}
              onChange={(e) => onSessionsChange(e.target.value)}
              placeholder="0"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:border-sky-400 focus:bg-white focus:ring-4 focus:ring-sky-100"
            />
            <button
              type="button"
              onClick={() => onSessionsChange(String((parseInt(sessions, 10) || 0) + 1))}
              className="w-11 h-11 shrink-0 rounded-xl border border-slate-200 bg-slate-50 text-slate-600 text-xl font-medium hover:bg-slate-100 hover:text-slate-900 transition-colors duration-200"
              aria-label="Increase sessions"
            >
              +
            </button>
          </div>
          <p className="mt-2 text-xs text-slate-400 flex items-center gap-1.5">
            <Dumbbell className="w-3.5 h-3.5" />
            Each session adds 500 ml to your daily target
          </p>
        </div>
      </div>

    </div>
  );
}

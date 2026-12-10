import { Scale } from 'lucide-react';

type Unit = 'metric' | 'imperial';

interface BmiPanelProps {
  weight: string;
  height: string;
  unit: Unit;
  onWeightChange: (v: string) => void;
  onHeightChange: (v: string) => void;
  onUnitChange: (u: Unit) => void;
}

export function getBmiCategory(bmi: number) {
  if (bmi < 18.5) return { label: 'Underweight', color: 'text-sky-600' };
  if (bmi < 25) return { label: 'Normal weight', color: 'text-emerald-600' };
  if (bmi < 30) return { label: 'Overweight', color: 'text-amber-600' };
  return { label: 'Obese', color: 'text-red-600' };
}

const RANGES = [
  { label: 'Underweight', range: '< 18.5' },
  { label: 'Normal', range: '18.5 – 24.9' },
  { label: 'Overweight', range: '25 – 29.9' },
  { label: 'Obese', range: '≥ 30' },
];

export default function BmiPanel({
  weight,
  height,
  unit,
  onWeightChange,
  onHeightChange,
  onUnitChange,
}: BmiPanelProps) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <span className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
          <Scale className="w-5 h-5" />
        </span>
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Body Mass Index</h2>
          <p className="text-sm text-slate-500">A general indicator of body fat based on your measurements</p>
        </div>
      </div>

      <div className="inline-flex rounded-lg bg-slate-100 p-1 mb-6">
        {(['metric', 'imperial'] as Unit[]).map((u) => (
          <button
            key={u}
            type="button"
            onClick={() => onUnitChange(u)}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${
              unit === u
                ? 'bg-white text-emerald-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {u === 'metric' ? 'Metric' : 'Imperial'}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Weight ({unit === 'metric' ? 'kilograms' : 'pounds'})
          </label>
          <input
            type="number"
            min="0"
            value={weight}
            onChange={(e) => onWeightChange(e.target.value)}
            placeholder={unit === 'metric' ? 'e.g. 70' : 'e.g. 155'}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Height ({unit === 'metric' ? 'centimeters' : 'inches'})
          </label>
          <input
            type="number"
            min="0"
            value={height}
            onChange={(e) => onHeightChange(e.target.value)}
            placeholder={unit === 'metric' ? 'e.g. 175' : 'e.g. 69'}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
        {RANGES.map((r) => (
          <div key={r.label} className="flex items-center justify-between text-slate-500">
            <span>{r.label}</span>
            <span className="font-medium text-slate-700 tabular-nums">{r.range}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

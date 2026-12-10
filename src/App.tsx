import { useState } from 'react';
import { Activity, Droplets } from 'lucide-react';
import BmiPanel, { getBmiCategory } from '@/components/BmiPanel';
import WaterPanel, { calcWaterIntakeLiters } from '@/components/WaterPanel';

type Tab = 'bmi' | 'water';
type Unit = 'metric' | 'imperial';

export default function App() {
  const [tab, setTab] = useState<Tab>('bmi');
  const [unit, setUnit] = useState<Unit>('metric');
  const [bmiWeight, setBmiWeight] = useState('');
  const [bmiHeight, setBmiHeight] = useState('');
  const [waterWeight, setWaterWeight] = useState('');
  const [sessions, setSessions] = useState('0');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/60 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100/70 text-emerald-700 text-sm font-medium px-4 py-1.5 mb-4">
            <Activity className="w-4 h-4" />
            Fitness Calculator
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Know your numbers, <span className="text-emerald-600">own your health</span>
          </h1>
          <p className="text-slate-500 mt-2">
            Quick, science-based calculators for everyday fitness tracking
          </p>
        </header>

        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 ring-1 ring-slate-100 overflow-hidden">
          <div className="flex border-b border-slate-100">
            {(
              [
                { id: 'bmi' as Tab, label: 'BMI', icon: Activity },
                { id: 'water' as Tab, label: 'Water Intake', icon: Droplets },
              ]
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold transition-all duration-200 relative ${
                  tab === id
                    ? 'text-emerald-600'
                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
                {tab === id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500" />
                )}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-[1fr_1fr]">
            <section className="p-8 border-b md:border-b-0 md:border-r border-slate-100">
              {tab === 'bmi' ? (
                <BmiPanel
                  weight={bmiWeight}
                  height={bmiHeight}
                  unit={unit}
                  onWeightChange={setBmiWeight}
                  onHeightChange={setBmiHeight}
                  onUnitChange={setUnit}
                />
              ) : (
                <WaterPanel
                  weight={waterWeight}
                  sessions={sessions}
                  onWeightChange={setWaterWeight}
                  onSessionsChange={setSessions}
                />
              )}
            </section>

            <aside className="p-8 bg-gradient-to-b from-slate-50/80 to-white">
              {tab === 'bmi' ? (
                <BmiResult weight={bmiWeight} height={bmiHeight} unit={unit} />
              ) : (
                <WaterResult weight={waterWeight} sessions={sessions} />
              )}
            </aside>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          General guidance only — not a substitute for professional medical advice.
        </p>
      </div>
    </div>
  );
}

function BmiResult({
  weight,
  height,
  unit,
}: {
  weight: string;
  height: string;
  unit: Unit;
}) {
  const w = parseFloat(weight);
  const h = parseFloat(height);
  const valid = !isNaN(w) && w > 0 && !isNaN(h) && h > 0;

  const bmi = valid
    ? unit === 'metric'
      ? w / Math.pow(h / 100, 2)
      : (703 * w) / Math.pow(h, 2)
    : null;
  const category = bmi !== null ? getBmiCategory(bmi) : null;

  if (bmi === null || !category) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center py-10">
        <span className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
          <Activity className="w-6 h-6" />
        </span>
        <p className="font-medium text-slate-600 mb-1">No result yet</p>
        <p className="text-sm text-slate-400 max-w-xs">
          Fill in your weight and height on the left, and your BMI appears here instantly.
        </p>
      </div>
    );
  }

  const diff = bmi - 24.9;
  const hint =
    diff > 0
      ? `About ${diff.toFixed(1)} BMI points above the healthy range.`
      : bmi < 18.5
        ? `About ${(18.5 - bmi).toFixed(1)} BMI points below the healthy range.`
        : 'Right inside the healthy range — great work.';

  return (
    <div className="h-full flex flex-col">
      <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">
        Your result
      </h3>
      <div className="text-center mb-8">
        <p className="text-6xl font-bold text-slate-900 tabular-nums">{bmi.toFixed(1)}</p>
        <span
          className={`inline-block mt-3 px-4 py-1.5 rounded-full text-sm font-semibold ${category.color} bg-white ring-1 ring-slate-200`}
        >
          {category.label}
        </span>
      </div>

      <div className="relative h-3 rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-red-400 mb-2">
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border-4 border-emerald-500 shadow transition-all duration-500"
          style={{
            left: `${Math.min(Math.max(((bmi - 14) / (40 - 14)) * 100, 0), 100)}%`,
          }}
        />
      </div>
      <div className="flex justify-between text-xs text-slate-400 mb-8">
        <span>14</span>
        <span>28</span>
        <span>40</span>
      </div>

      <div className="rounded-2xl bg-white ring-1 ring-slate-200 p-5">
        <p className="text-sm text-slate-600 leading-relaxed">{hint}</p>
      </div>
    </div>
  );
}

function WaterResult({ weight, sessions }: { weight: string; sessions: string }) {
  const w = parseFloat(weight);
  const s = parseInt(sessions, 10);
  const valid = !isNaN(w) && w > 0 && !isNaN(s) && s >= 0;

  const total = valid ? calcWaterIntakeLiters(w, s) : 0;

  if (!valid) {    return (
      <div className="h-full flex flex-col items-center justify-center text-center py-10">
        <span className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
          <Droplets className="w-6 h-6" />
        </span>
        <p className="font-medium text-slate-600 mb-1">No result yet</p>
        <p className="text-sm text-slate-400 max-w-xs">
          Fill in your weight and exercise sessions on the left, and your daily water target
          appears here instantly.
        </p>
      </div>
    );
  }

  const baseLiters = (w * 35) / 1000;
  const extraLiters = total - baseLiters;

  const fillPercent = Math.min((total / 5) * 100, 100);

  return (
    <div className="h-full flex flex-col">
      <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6">
        Your result
      </h3>
      <div className="flex items-center gap-6 mb-8">
        <div className="relative w-24 h-28 shrink-0 rounded-b-2xl rounded-t-lg border-2 border-sky-200 bg-white overflow-hidden">
          <div
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-sky-500 to-sky-400 transition-all duration-700"
            style={{ height: `${fillPercent}%` }}
          />
        </div>
        <div>
          <p className="text-5xl font-bold text-slate-900 tabular-nums">
            {total.toFixed(2)}
            <span className="text-lg font-medium text-slate-400 ml-1">L</span>
          </p>
          <p className="text-sm text-slate-500 mt-1">
            ≈ {Math.ceil(total / 0.25)} glasses (250 ml each)
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="rounded-2xl bg-white ring-1 ring-slate-200 p-5">
          <div className="flex items-center justify-between mb-2 text-sm">
            <span className="text-slate-500">Base need ({w} kg × 35 ml)</span>
            <span className="font-semibold text-slate-900 tabular-nums">
              {baseLiters.toFixed(2)} L
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-sky-400 rounded-full transition-all duration-500"
              style={{ width: `${(baseLiters / total) * 100}%` }}
            />
          </div>
        </div>
        <div className="rounded-2xl bg-white ring-1 ring-slate-200 p-5">
          <div className="flex items-center justify-between mb-2 text-sm">
            <span className="text-slate-500">
              Exercise ({s} session{s === 1 ? '' : 's'} × 500 ml)
            </span>
            <span className="font-semibold text-slate-900 tabular-nums">
              {extraLiters.toFixed(2)} L
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full bg-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${(extraLiters / total) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Scale, Ruler, Droplets, LandPlot } from 'lucide-react';
import PageIntro from '../components/PageIntro';

// factor = how many BASE units one of this unit equals
const CATEGORIES = {
  area: {
    label: 'Area', icon: LandPlot, base: 'sq ft',
    units: [['Marla', 272.25], ['Kanal', 5445], ['Square feet', 1], ['Square metres', 10.7639]],
    note: '1 marla = 272.25 sq ft and 1 kanal = 20 marla.'
  },
  volume: {
    label: 'Paint volume', icon: Droplets, base: 'litre',
    units: [['Litres', 1], ['Millilitres', 0.001], ['Gallon (3.785 L)', 3.785], ['Quarter (about 0.95 L)', 0.946]],
    note: 'Paint tins are often sold as a gallon or a quarter, but the exact volume differs by brand. The tin label is final.'
  },
  length: {
    label: 'Length', icon: Ruler, base: 'feet',
    units: [['Feet', 1], ['Inches', 1 / 12], ['Metres', 3.28084], ['Centimetres', 0.0328084]],
    note: '1 foot = 12 inches = 30.48 cm.'
  }
};

const inputClass =
  'w-full rounded-lg border border-border bg-white px-3 py-2.5 text-base text-text-primary placeholder:text-slate-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 sm:text-sm';

const format = (n) => {
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  const digits = abs >= 1000 ? 0 : abs >= 10 ? 2 : abs >= 1 ? 3 : 4;
  return Number(n.toFixed(digits)).toLocaleString('en-US', { maximumFractionDigits: digits });
};

function UnitConverter() {
  const [category, setCategory] = useState('area');
  const [fromIndex, setFromIndex] = useState(0);
  const [value, setValue] = useState('1');

  const current = CATEGORIES[category];
  const results = useMemo(() => {
    const amount = Number(value);
    if (!Number.isFinite(amount) || value === '') return null;
    const inBase = amount * current.units[fromIndex][1];
    return current.units.map(([name, factor]) => ({ name, value: inBase / factor }));
  }, [current, fromIndex, value]);

  const switchCategory = (key) => {
    setCategory(key);
    setFromIndex(0);
  };

  return (
    <div>
      <Helmet>
        <title>Unit Converter — Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="Convert marla and kanal to square feet, gallons to litres, and feet to metres." />
      </Helmet>
      <PageIntro icon={Scale} title="Unit Converter" text="Marla, kanal, square feet, litres, gallons and more." />
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="rounded-xl border border-border bg-white p-5 shadow-sm sm:p-6">
          <div className="grid grid-cols-3 gap-2 rounded-lg bg-bg-light p-1">
            {Object.entries(CATEGORIES).map(([key, item]) => {
              const Icon = item.icon;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => switchCategory(key)}
                  aria-pressed={category === key}
                  className={`flex flex-col items-center gap-1 rounded-md px-2 py-2 text-xs font-medium transition-colors sm:flex-row sm:justify-center sm:gap-2 sm:text-sm ${category === key ? 'bg-white text-primary-700 shadow-sm' : 'text-text-secondary hover:text-text-primary'}`}
                >
                  <Icon size={18} strokeWidth={1.8} />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-[1fr_1.2fr] gap-3">
            <label className="block">
              <span className="text-sm font-medium text-text-primary">Value</span>
              <input className={`${inputClass} mt-1.5`} inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} placeholder="1" />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-text-primary">From</span>
              <select className={`${inputClass} mt-1.5`} value={fromIndex} onChange={(e) => setFromIndex(Number(e.target.value))}>
                {current.units.map(([name], index) => (
                  <option key={name} value={index}>{name}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-5 divide-y divide-border rounded-lg border border-border">
            {results ? (
              results.map((row, index) => (
                <div key={row.name} className={`flex items-center justify-between gap-3 px-4 py-3 text-sm ${index === fromIndex ? 'bg-primary-50' : ''}`}>
                  <span className="text-text-secondary">{row.name}</span>
                  <span className="font-semibold text-text-primary">{format(row.value)}</span>
                </div>
              ))
            ) : (
              <p className="px-4 py-3 text-sm text-text-secondary">Enter a number to convert.</p>
            )}
          </div>
          <p className="mt-4 text-xs leading-5 text-text-secondary">{current.note}</p>
        </div>
      </div>
    </div>
  );
}

export default UnitConverter;

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageIntro from '../components/PageIntro';

// Rules of thumb (same ones the shop assistant uses): one litre covers roughly 100-130 sq ft per coat.
const COVERAGE_MIN = 100;
const COVERAGE_MAX = 130;
const DOOR_AREA = 21; // about 3 x 7 ft
const WINDOW_AREA = 12; // about 3 x 4 ft
const FT_PER_M = 3.281;

const toNumber = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-text-primary">{label}</span>
      <div className="mt-1.5">{children}</div>
      {hint && <span className="mt-1 block text-xs text-text-secondary">{hint}</span>}
    </label>
  );
}

const inputClass =
  'w-full rounded-lg border border-border bg-surface px-3 py-2.5 text-base text-text-primary placeholder:text-slate-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 sm:text-sm';

function PaintCalculator() {
  const [mode, setMode] = useState('room');
  const [unit, setUnit] = useState('ft');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('10');
  const [doors, setDoors] = useState('1');
  const [windows, setWindows] = useState('2');
  const [ceiling, setCeiling] = useState(true);
  const [coats, setCoats] = useState(2);
  const [area, setArea] = useState('');

  const result = useMemo(() => {
    const k = unit === 'm' ? FT_PER_M : 1;
    let total = 0;
    let walls = 0;
    let ceil = 0;
    if (mode === 'room') {
      const l = toNumber(length) * k;
      const w = toNumber(width) * k;
      const h = toNumber(height) * k;
      if (!l || !w || !h) return null;
      walls = Math.max(0, 2 * (l + w) * h - toNumber(doors) * DOOR_AREA - toNumber(windows) * WINDOW_AREA);
      ceil = ceiling ? l * w : 0;
      total = walls + ceil;
    } else {
      total = toNumber(area) * (unit === 'm' ? FT_PER_M * FT_PER_M : 1);
    }
    if (!total) return null;
    const litresMin = (total * coats) / COVERAGE_MAX;
    const litresMax = ((total * coats) / COVERAGE_MIN) * 1.1; // +10% spare for touch-ups
    const primerMin = total / COVERAGE_MAX;
    const primerMax = total / COVERAGE_MIN;
    // Pack suggestion (sizes differ a little by brand): drum ~18 L, gallon ~4 L, quarter ~1 L
    let left = Math.ceil(litresMax);
    const drums = Math.floor(left / 18);
    left -= drums * 18;
    let gallons = Math.floor(left / 4);
    left -= gallons * 4;
    let quarters = left;
    if (quarters >= 3) {
      gallons += 1;
      quarters = 0;
    }
    return { total, walls, ceil, litresMin, litresMax, primerMin, primerMax, drums, gallons, quarters };
  }, [mode, unit, length, width, height, doors, windows, ceiling, coats, area]);

  const fmt = (n) => (n >= 10 ? Math.round(n) : Math.round(n * 10) / 10);
  const areaUnit = unit === 'm' ? 'sq m' : 'sq ft';
  const showArea = (sqft) => (unit === 'm' ? Math.round(sqft / (FT_PER_M * FT_PER_M)) : Math.round(sqft));

  return (
    <div>
      <Helmet>
        <title>Paint Calculator | Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="Estimate how many litres of paint you need for a room. Enter the size, doors, windows and number of coats." />
      </Helmet>
      <PageIntro title="Paint Calculator" text="Enter your room size to get an estimate of the paint you need. It is a guide only; the coverage printed on the tin is final." />

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:py-12">
        <section className="border border-border bg-surface p-5 sm:p-6">
          <div className="grid grid-cols-2 gap-2 rounded-lg bg-bg-light p-1">
            {[
              ['room', 'By room size'],
              ['area', 'By total area']
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMode(key)}
                aria-pressed={mode === key}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${mode === key ? 'bg-surface text-primary-700' : 'text-text-secondary hover:text-text-primary'}`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3">
            <span className="text-sm font-medium text-text-primary">Unit</span>
            <div className="flex overflow-hidden rounded-lg border border-border">
              {[
                ['ft', 'Feet'],
                ['m', 'Metres']
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setUnit(key)}
                  aria-pressed={unit === key}
                  className={`px-4 py-1.5 text-sm transition-colors ${unit === key ? 'bg-primary-600 text-white' : 'bg-surface text-text-secondary hover:bg-bg-light'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {mode === 'room' ? (
            <div className="mt-5 grid grid-cols-3 gap-3">
              <Field label="Length">
                <input className={inputClass} inputMode="decimal" value={length} onChange={(e) => setLength(e.target.value)} placeholder="14" />
              </Field>
              <Field label="Width">
                <input className={inputClass} inputMode="decimal" value={width} onChange={(e) => setWidth(e.target.value)} placeholder="12" />
              </Field>
              <Field label="Height">
                <input className={inputClass} inputMode="decimal" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="10" />
              </Field>
              <Field label="Doors">
                <input className={inputClass} inputMode="numeric" value={doors} onChange={(e) => setDoors(e.target.value)} />
              </Field>
              <Field label="Windows">
                <input className={inputClass} inputMode="numeric" value={windows} onChange={(e) => setWindows(e.target.value)} />
              </Field>
              <div className="flex items-end">
                <label className="flex w-full cursor-pointer items-center gap-2 rounded-lg border border-border px-3 py-2.5 text-sm text-text-primary">
                  <input type="checkbox" checked={ceiling} onChange={(e) => setCeiling(e.target.checked)} className="h-4 w-4 accent-blue-600" />
                  Ceiling
                </label>
              </div>
            </div>
          ) : (
            <div className="mt-5">
              <Field label={`Total area to paint (${areaUnit})`} hint="Walls and ceiling together, after leaving out doors and windows.">
                <input className={inputClass} inputMode="decimal" value={area} onChange={(e) => setArea(e.target.value)} placeholder="450" />
              </Field>
            </div>
          )}

          <div className="mt-5">
            <span className="text-sm font-semibold text-text-primary">Coats</span>
            <div className="mt-1.5 flex gap-2">
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setCoats(n)}
                  aria-pressed={coats === n}
                  className={`h-10 w-14 rounded-lg border text-sm font-medium transition-colors ${coats === n ? 'border-primary-600 bg-primary-600 text-white' : 'border-border bg-surface text-text-primary hover:bg-bg-light'}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </section>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="border border-border bg-surface p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-text-primary">Your estimate</h2>
            {result ? (
              <dl className="mt-4 divide-y divide-border border-y border-border">
                <div className="py-3">
                  <dt className="text-sm text-text-secondary">Area to paint</dt>
                  <dd className="font-heading text-3xl font-semibold text-text-primary">{showArea(result.total)} <span className="text-lg font-medium text-text-secondary">{areaUnit}</span></dd>
                </div>
                <div className="py-3">
                  <dt className="text-sm text-text-secondary">Paint needed for {coats} coat{coats > 1 ? 's' : ''}</dt>
                  <dd className="font-heading text-3xl font-semibold text-text-primary">{fmt(result.litresMin)} to {fmt(result.litresMax)} <span className="text-lg font-medium text-text-secondary">litres</span></dd>
                </div>
                <div className="py-3">
                  <dt className="text-sm text-text-secondary">Roughly</dt>
                  <dd className="text-lg font-semibold text-text-primary">
                    {[result.drums ? `${result.drums} drum${result.drums > 1 ? 's' : ''}` : '', result.gallons ? `${result.gallons} gallon${result.gallons > 1 ? 's' : ''}` : '', result.quarters ? `${result.quarters} quarter${result.quarters > 1 ? 's' : ''}` : '']
                      .filter(Boolean)
                      .join(' + ') || '1 quarter'}
                  </dd>
                </div>
              </dl>
            ) : (
              <p className="mt-3 text-base text-text-secondary">Fill in the size to see how much paint you need.</p>
            )}
            {result && (
              <p className="mt-3 text-sm leading-6 text-text-secondary">New or puttied walls also need one coat of primer: about {fmt(result.primerMin)} to {fmt(result.primerMax)} litres.</p>
            )}
            <p className="mt-3 text-sm leading-6 text-text-secondary">
              Includes 10% spare for touch-ups. A gallon is roughly 3.6 to 4 litres, a quarter roughly 1 litre and a drum 18 to 20 litres. Sizes differ by brand.
            </p>
            <Link to="/products" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover">
              Browse paints
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default PaintCalculator;

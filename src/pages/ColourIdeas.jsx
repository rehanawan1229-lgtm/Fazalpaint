import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Palette, BedDouble, Sofa, Baby, CookingPot, Bath, Home as HomeIcon, Plus, Check, ShoppingCart, Wand2, ArrowRight } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/motion/Reveal';
import { apiCached } from '../lib/adminApi';
import { useCart } from '../components/Cart/useCart';
import { buildLines } from '../lib/shades';
import { THEMES, buildPalette, companionsFor } from '../lib/colorTheory';

const THEME_ICONS = { bedroom: BedDouble, living: Sofa, kids: Baby, kitchen: CookingPot, bathroom: Bath, outside: HomeIcon };

const chipClass = (active) =>
  `flex-shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${active ? 'border-primary-600 bg-primary-600 text-white' : 'border-border bg-white text-text-secondary hover:bg-bg-light'}`;

function ColourIdeas() {
  const { addItem, openCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lineId, setLineId] = useState(null);
  const [size, setSize] = useState('');
  const [added, setAdded] = useState({});
  const [notice, setNotice] = useState('');
  const [baseKey, setBaseKey] = useState('');
  const timers = useRef([]);

  useEffect(() => {
    let alive = true;
    apiCached('/api/products?inherit=1', (data) => {
      if (!alive) return;
      setProducts(data || []);
      setLoading(false);
    }).catch(() => alive && setLoading(false));
    return () => {
      alive = false;
      timers.current.forEach(clearTimeout);
    };
  }, []);

  const lines = useMemo(() => buildLines(products), [products]);

  // Sizes that actually have shades in stock, per product line
  const lineInfo = useMemo(
    () =>
      lines
        .map((line) => {
          const bySize = new Map();
          line.shades.forEach((shade) =>
            shade.variants.forEach((v) => {
              if (!v.in_stock || !v.packaging) return;
              if (!bySize.has(v.packaging)) bySize.set(v.packaging, new Set());
              bySize.get(v.packaging).add(shade.key);
            })
          );
          const sizes = [...bySize.entries()].map(([name, keys]) => ({ name, count: keys.size })).sort((a, b) => b.count - a.count);
          return { line, sizes, total: sizes.reduce((max, s) => Math.max(max, s.count), 0) };
        })
        .filter((info) => info.sizes.length > 0)
        .sort((a, b) => b.total - a.total),
    [lines]
  );

  const activeInfo = lineInfo.find((info) => info.line.id === lineId) || lineInfo[0];
  const activeSize = activeInfo?.sizes.find((s) => s.name === size)?.name || activeInfo?.sizes[0]?.name || '';

  // Only shades that are in stock in the chosen size
  const shades = useMemo(() => {
    if (!activeInfo || !activeSize) return [];
    return activeInfo.line.shades.filter((shade) => shade.variants.some((v) => v.in_stock && v.packaging === activeSize));
  }, [activeInfo, activeSize]);

  const palettes = useMemo(() => THEMES.map((theme) => buildPalette(theme, shades)).filter(Boolean), [shades]);

  const baseShade = shades.find((s) => s.key === baseKey) || null;
  const companions = useMemo(() => (baseShade ? companionsFor(baseShade, shades) : []), [baseShade, shades]);

  const flash = (key) => {
    setAdded((current) => ({ ...current, [key]: true }));
    timers.current.push(setTimeout(() => setAdded((current) => ({ ...current, [key]: false })), 1600));
  };

  const cartItemFor = (shade) => {
    const variant = shade.variants.find((v) => v.in_stock && v.packaging === activeSize);
    if (!variant) return null;
    return {
      id: variant.id,
      name: variant.name || activeInfo.line.title,
      brand: variant.brand || activeInfo.line.brand,
      packaging: variant.packaging,
      colorName: variant.color_name || undefined,
      colorCode: variant.color_code || undefined,
      swatchHex: variant.swatch_hex || undefined,
      price: variant.price,
      quantity: 1
    };
  };

  const addShade = (shade) => {
    const item = cartItemFor(shade);
    if (!item) return;
    addItem(item);
    flash(shade.key);
    setNotice('');
  };

  const addAll = (key, list) => {
    let count = 0;
    list.forEach((shade) => {
      const item = cartItemFor(shade);
      if (item) {
        addItem(item);
        count += 1;
        flash(shade.key);
      }
    });
    flash(key);
    setNotice(`${count} shade${count === 1 ? '' : 's'} added to your cart`);
  };

  const renderAddButton = (shade) => (
    <button
      type="button"
      onClick={() => addShade(shade)}
      className={`mt-2 flex h-8 w-full items-center justify-center gap-1 rounded-md border text-xs font-medium transition-colors ${added[shade.key] ? 'border-green-600 bg-green-50 text-green-700' : 'border-border bg-white text-text-primary hover:bg-primary-50 hover:text-primary-700'}`}
      aria-label={`Add ${shade.name} to cart`}
    >
      {added[shade.key] ? <Check size={14} /> : <Plus size={14} />}
      {added[shade.key] ? 'Added' : 'Add'}
    </button>
  );

  const renderSwatch = (shade, label, hint) => (
    <div key={label} className="min-w-0">
      <span className="block aspect-square rounded-lg border border-black/10" style={{ backgroundColor: shade.hex }} title={hint} />
      <span className="mt-1.5 block truncate text-[10px] text-text-secondary sm:text-[11px]">{label}</span>
      <span className="block truncate text-[11px] font-medium text-text-primary sm:text-xs">{shade.name || 'Shade'}</span>
      {shade.code && <span className="block text-[11px] text-text-secondary">{shade.code}</span>}
      {renderAddButton(shade)}
    </div>
  );

  return (
    <div>
      <Helmet>
        <title>Colour Ideas — Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="Colour combinations for every room, picked from the shades we have in stock. Add them straight to your cart." />
      </Helmet>
      <PageIntro icon={Palette} title="Colour Ideas" text="Colour combinations for each room, picked from the shades we have in stock right now. Add any shade to your cart with one tap." />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        {loading ? (
          <p className="py-10 text-center text-sm text-text-secondary">Finding colours in stock…</p>
        ) : !activeInfo || shades.length < 3 ? (
          <div className="rounded-xl border border-border bg-white p-6 text-center">
            <p className="text-sm text-text-secondary">There are not enough shades in stock to suggest combinations right now.</p>
            <Link to="/products" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-700">
              Browse products <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <>
            {/* Product line and pack size: the ideas use only shades in stock in this line and size */}
            <div className="mb-6 rounded-xl border border-border bg-white p-4 shadow-sm">
              {lineInfo.length > 1 && (
                <div className="mb-3">
                  <p className="mb-2 text-xs font-medium text-text-secondary">Product</p>
                  <div className="no-scrollbar flex gap-2 overflow-x-auto">
                    {lineInfo.map((info) => (
                      <button key={info.line.id} type="button" onClick={() => { setLineId(info.line.id); setSize(''); setBaseKey(''); }} aria-pressed={info.line.id === activeInfo.line.id} className={chipClass(info.line.id === activeInfo.line.id)}>
                        {info.line.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <p className="mb-2 text-xs font-medium text-text-secondary">{lineInfo.length > 1 ? 'Pack size' : `${activeInfo.line.title} · pack size`}</p>
                <div className="no-scrollbar flex gap-2 overflow-x-auto">
                  {activeInfo.sizes.map((s) => (
                    <button key={s.name} type="button" onClick={() => setSize(s.name)} aria-pressed={s.name === activeSize} className={chipClass(s.name === activeSize)}>
                      {s.name} <span className="opacity-70">· {s.count}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {notice && (
              <div className="mb-6 flex items-center justify-between gap-3 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">
                <span className="flex items-center gap-2"><Check size={16} /> {notice}</span>
                <button type="button" onClick={openCart} className="inline-flex items-center gap-1.5 rounded-md bg-green-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-800">
                  <ShoppingCart size={14} /> View cart
                </button>
              </div>
            )}

            {/* Room palettes */}
            <div className="grid gap-4 lg:grid-cols-2">
              {palettes.map((palette, index) => {
                const Icon = THEME_ICONS[palette.theme.id] || Palette;
                const key = `palette-${palette.theme.id}`;
                return (
                  <Reveal key={palette.theme.id} delay={Math.min(index, 3) * 0.04} className="rounded-xl border border-border bg-white p-5 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                          <Icon size={20} strokeWidth={1.8} />
                        </span>
                        <div>
                          <h2 className="text-base font-semibold text-text-primary">{palette.theme.name}</h2>
                          <p className="text-xs text-text-secondary">{palette.harmony.text}</p>
                        </div>
                      </div>
                      <span className="flex-shrink-0 rounded-md bg-amber-50 px-2 py-1 text-[11px] font-medium text-amber-700">{palette.harmony.label}</span>
                    </div>

                    <div className={`mt-4 grid ${palette.items.length === 4 ? 'grid-cols-4' : 'grid-cols-3'} gap-2 sm:gap-3`}>
                      {palette.items.map((item) => (
                        renderSwatch(item.shade, item.role)
                      ))}
                    </div>

                    <p className="mt-4 text-xs leading-5 text-text-secondary">{palette.theme.tip}</p>
                    <button
                      type="button"
                      onClick={() => addAll(key, palette.items.map((item) => item.shade))}
                      className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${added[key] ? 'bg-green-600 text-white' : 'bg-primary-600 text-white hover:bg-primary-700'}`}
                    >
                      {added[key] ? <Check size={16} /> : <ShoppingCart size={16} />}
                      {added[key] ? 'Added to cart' : `Add all ${palette.items.length} to cart`}
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* Start from a colour */}
            <section className="mt-10 rounded-xl border border-border bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                  <Wand2 size={20} strokeWidth={1.8} />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-text-primary">Start from a colour you like</h2>
                  <p className="text-xs text-text-secondary">Tap a shade and we will suggest what goes with it.</p>
                </div>
              </div>
              <div className="mt-4 grid max-h-56 grid-cols-8 gap-2 overflow-y-auto p-1 sm:grid-cols-12">
                {shades.map((shade) => (
                  <button
                    key={shade.key}
                    type="button"
                    onClick={() => setBaseKey(shade.key)}
                    aria-pressed={baseKey === shade.key}
                    aria-label={`${shade.name || 'Shade'} ${shade.code || ''}`}
                    title={`${shade.name || 'Shade'} ${shade.code || ''}`}
                    className={`aspect-square rounded-md border border-black/10 ${baseKey === shade.key ? 'ring-2 ring-primary-600 ring-offset-2' : 'hover:shadow-md'}`}
                    style={{ backgroundColor: shade.hex }}
                  />
                ))}
              </div>

              {baseShade && (
                <div className="mt-5">
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3">
                    {renderSwatch(baseShade, 'Your colour')}
                    {companions.map((pick) => (
                      renderSwatch(pick.shade, pick.label, pick.why)
                    ))}
                  </div>
                  {companions.length > 0 && (
                    <ul className="mt-4 space-y-1 text-xs leading-5 text-text-secondary">
                      {companions.map((pick) => (
                        <li key={pick.label}><span className="font-medium text-text-primary">{pick.label}:</span> {pick.why}</li>
                      ))}
                    </ul>
                  )}
                  <button
                    type="button"
                    onClick={() => addAll('companions', [baseShade, ...companions.map((c) => c.shade)])}
                    className={`mt-4 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors sm:w-auto ${added.companions ? 'bg-green-600 text-white' : 'bg-primary-600 text-white hover:bg-primary-700'}`}
                  >
                    {added.companions ? <Check size={16} /> : <ShoppingCart size={16} />}
                    {added.companions ? 'Added to cart' : `Add all ${companions.length + 1} to cart`}
                  </button>
                </div>
              )}
            </section>

            <p className="mt-6 rounded-lg bg-bg-light p-4 text-xs leading-5 text-text-secondary">
              Combinations are suggested from colour harmony (how colours sit on the colour wheel) using the shades in stock today. Screen colours can differ a little from the real paint, so check the shade card in the shop. Not sure how much paint you need? Try the{' '}
              <Link to="/paint-calculator" className="font-medium text-primary-700 hover:underline">Paint Calculator</Link>.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default ColourIdeas;

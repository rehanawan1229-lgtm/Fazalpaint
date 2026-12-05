import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Palette, Search, X, Ban, ArrowRight } from '../components/icons';
import PageIntro from '../components/PageIntro';
import { apiCached } from '../lib/adminApi';
import { buildLines } from '../lib/shades';

function ShadeCard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [brand, setBrand] = useState('All');
  const [selected, setSelected] = useState(null); // { lineId, key }

  useEffect(() => {
    let alive = true;
    apiCached('/api/products?inherit=1', (data) => {
      if (!alive) return;
      setProducts(data || []);
      setLoading(false);
    }).catch(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const lines = useMemo(() => buildLines(products), [products]);
  const brands = useMemo(() => ['All', ...new Set(lines.map((l) => l.brand).filter(Boolean))], [lines]);

  const visibleLines = useMemo(() => {
    const q = query.trim().toLowerCase();
    return lines
      .filter((line) => brand === 'All' || line.brand === brand)
      .map((line) => ({ ...line, shades: q ? line.shades.filter((s) => `${s.name} ${s.code}`.toLowerCase().includes(q)) : line.shades }))
      .filter((line) => line.shades.length > 0);
  }, [lines, query, brand]);

  const picked = useMemo(() => {
    if (!selected) return null;
    const line = lines.find((l) => l.id === selected.lineId);
    const shade = line?.shades.find((s) => s.key === selected.key);
    return line && shade ? { line, shade } : null;
  }, [selected, lines]);

  const pickedLink = picked ? (picked.shade.variants.find((v) => v.in_stock) || picked.shade.variants[0]) : null;
  const pickedSizes = picked ? [...new Set(picked.shade.variants.filter((v) => v.in_stock).map((v) => v.packaging).filter(Boolean))] : [];

  return (
    <div>
      <Helmet>
        <title>Colour Shade Card | Fazal Paint Hardware and Trolley House</title>
        <meta name="description" content="Browse every paint shade in one place. Tap a colour to see its name, code and available sizes." />
      </Helmet>
      <PageIntro icon={Palette} title="Colour Shade Card" text="Every shade in one place. Tap a colour to see its name, code and the sizes in stock. Screen colours can differ a little from the real paint, so check the shade card in the shop before you decide." />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Selected shade */}
        <div className="sticky top-[118px] z-20 mb-6 rounded-xl border border-border bg-surface p-3 lg:top-[84px]">
          {picked ? (
            <div className="flex items-center gap-3">
              <span className="h-12 w-12 flex-shrink-0 rounded-lg border border-black/10" style={{ backgroundColor: picked.shade.hex }} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-text-primary">
                  {picked.shade.name || 'Shade'} {picked.shade.code && <span className="ml-1 rounded-md bg-primary-50 px-1.5 py-0.5 text-xs font-medium text-primary-700">{picked.shade.code}</span>}
                </p>
                <p className="truncate text-xs text-text-secondary">
                  {picked.line.title}
                  {pickedSizes.length ? ` · ${pickedSizes.join(', ')}` : ' · Out of stock right now'}
                </p>
              </div>
              {pickedLink && (
                <Link to={`/products/${pickedLink.id}`} className="inline-flex flex-shrink-0 items-center gap-1 rounded-lg bg-primary-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-primary-700 sm:text-sm">
                  View <ArrowRight size={14} />
                </Link>
              )}
            </div>
          ) : (
            <p className="flex items-center gap-2 px-1 py-2 text-sm text-text-secondary">
              <Palette size={16} className="text-primary-600" /> Tap any colour below
            </p>
          )}
        </div>

        {/* Search + brand */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search colour name or code"
              aria-label="Search colour name or code"
              className="w-full rounded-lg border border-border bg-surface py-2.5 pl-9 pr-9 text-base text-text-primary placeholder:text-slate-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 sm:text-sm"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-text-primary">
                <X size={14} />
              </button>
            )}
          </div>
          {brands.length > 2 && (
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {brands.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setBrand(name)}
                  aria-pressed={brand === name}
                  className={`flex-shrink-0 rounded border px-4 py-2 text-sm font-medium transition-colors ${brand === name ? 'border-primary-600 bg-primary-600 text-white' : 'border-border bg-surface text-text-secondary hover:bg-bg-light'}`}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
        </div>

        {loading ? (
          <div className="space-y-8" aria-busy="true" aria-label="Loading colours">
            {[0, 1].map((row) => (
              <div key={row}>
                <div className="skeleton mb-3 h-5 w-48" />
                <div className="grid grid-cols-7 gap-2 sm:grid-cols-10 lg:grid-cols-12">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div key={i} className="skeleton aspect-square" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : visibleLines.length === 0 ? (
          <p className="py-10 text-center text-sm text-text-secondary">{query ? `No colour matches "${query}".` : 'Colours will appear here once they are added to the shop.'}</p>
        ) : (
          <div className="space-y-8">
            {visibleLines.map((line) => (
              <section key={line.id}>
                <div className="mb-3 flex items-baseline justify-between gap-3">
                  <h2 className="text-base font-semibold text-text-primary">{line.title}</h2>
                  <span className="text-xs text-text-secondary">{line.shades.length} shades{line.brand ? ` · ${line.brand}` : ''}</span>
                </div>
                <div className="grid grid-cols-7 gap-2 sm:grid-cols-10 lg:grid-cols-12">
                  {line.shades.map((shade) => {
                    const active = selected && selected.lineId === line.id && selected.key === shade.key;
                    const label = `${shade.name || 'Shade'}${shade.code ? ` ${shade.code}` : ''}${shade.inStock ? '' : ' (out of stock)'}`;
                    return (
                      <button
                        key={shade.key}
                        type="button"
                        onClick={() => setSelected({ lineId: line.id, key: shade.key })}
                        title={label}
                        aria-label={label}
                        aria-pressed={Boolean(active)}
                        className={`relative aspect-square rounded-md border border-black/10 transition-shadow ${active ? 'ring-2 ring-primary-600 ring-offset-2' : 'hover:shadow-md'} ${shade.inStock ? '' : 'opacity-70'}`}
                        style={{ backgroundColor: shade.hex }}
                      >
                        {!shade.inStock && (
                          <span className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-surface sm:h-5 sm:w-5">
                              <Ban size={14} strokeWidth={2.6} className="text-red-600" />
                            </span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ShadeCard;

import { Helmet } from 'react-helmet-async';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, History, Store, Paintbrush, Truck, Phone, MessageSquare, MapPin, Wrench, ImageOff, Palette, Calculator, BookOpen, Boxes, Camera } from 'lucide-react';
import Hero from '../components/Hero/Hero';
import EditableText from '../components/EditableText';
import Reveal from '../components/motion/Reveal';
import Carousel from '../components/Carousel';
import ProductCard from '../components/ProductCard';
import ProductCardSkeleton from '../components/ProductCardSkeleton';
import { api, apiCached, uploadImage, markDataChanged, resolveImageUrl } from '../lib/adminApi';
import { useAdminAuth } from '../contexts/AdminAuthContext';
import { normalizeProductCatalog } from '../lib/productCatalog';
import { BRANCHES, SHOP } from '../data/shopInfo';

const DEFAULT_DEPARTMENTS = ['Paint', 'Hardware', 'Paint Additives'];

// Short, factual one-liners for the category cards (no marketing claims).
const DEPARTMENT_INFO = {
  Paint: { slug: 'paint', title: 'Paint', text: 'Master, Berger and Choice paints', icon: Paintbrush },
  Hardware: { slug: 'hardware', title: 'Hardware & Tools', text: 'Tools, fittings and trolleys', icon: Wrench },
  'Paint Additives': { slug: 'paint-additives', title: 'Paint Additives', text: 'Primers, putty and finishing supplies', icon: Paintbrush }
};

const TOOL_TILES = [
  { to: '/colours', icon: Palette, title: 'Colour shade card', text: 'See every shade and its code', tint: 'bg-primary-50 text-primary-600' },
  { to: '/paint-calculator', icon: Calculator, title: 'Paint calculator', text: 'How much paint do I need?', tint: 'bg-amber-50 text-amber-600' },
  { to: '/paint-guide', icon: BookOpen, title: 'Paint guide', text: 'Simple tips for a good finish', tint: 'bg-primary-50 text-primary-600' },
  { to: '/bulk-orders', icon: Boxes, title: 'Bulk orders', text: 'Quotations for larger needs', tint: 'bg-amber-50 text-amber-600' }
];

const BRAND_TILES = [
  { name: 'Master Paints', slug: 'master', label: 'Master' },
  { name: 'Berger Paints', slug: 'berger', label: 'Berger' },
  { name: 'Choice Paints', slug: 'choice', label: 'Choice' }
];

const TRUST_ITEMS = [
  { icon: History, title: 'Since 1982', text: 'Serving Dera Ismail Khan' },
  { icon: Store, title: '2 Branches', text: 'Both on Bannu Road' },
  { icon: Paintbrush, title: 'Master, Berger, Choice', text: 'Paint brands in stock' },
  { icon: Truck, title: 'Delivery', text: 'Across Pakistan' }
];

// Shows the photo the admin uploaded, else a file from /public, else a neat grey box (never a broken image).
function ImageSlot({ src, fallbackSrc, alt, className = '', fit = 'object-contain', children }) {
  const [failedSrc, setFailedSrc] = useState('');
  const current = src && failedSrc !== src ? src : fallbackSrc && failedSrc !== fallbackSrc ? fallbackSrc : '';
  if (!current) {
    return (
      <div className={`flex items-center justify-center bg-slate-100 text-slate-400 ${className}`} aria-hidden="true">
        {children || <ImageOff size={22} />}
      </div>
    );
  }
  return <img src={current} alt={alt} loading="lazy" decoding="async" onError={() => setFailedSrc(current)} className={`${fit} ${className}`} />;
}

// Admin edit mode only: a small "replace photo" button.
function UploadButton({ label, busy, onFile }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-dashed border-amber-400 bg-white px-2 py-1 text-[11px] font-medium text-text-primary hover:bg-amber-50">
      <Camera size={13} />
      {busy ? 'Uploading…' : label}
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) onFile(file);
        }}
      />
    </label>
  );
}

// Phone and desktop can have different brand photos. Falls back to the brand name if no photo exists.
function BrandImage({ mobileSrc, desktopSrc, label }) {
  // Remember WHICH pair of photos failed, so a newly uploaded photo gets a fresh try.
  const key = `${mobileSrc}|${desktopSrc}`;
  const [failedKey, setFailedKey] = useState('');
  if (failedKey === key) return <span className="text-lg font-semibold tracking-tight text-primary-900 sm:text-2xl">{label}</span>;
  return (
    <picture className="flex h-full w-full items-center justify-center">
      <source media="(max-width: 639px)" srcSet={mobileSrc} />
      <img src={desktopSrc} alt={`${label} Paints`} loading="lazy" decoding="async" onError={() => setFailedKey(key)} className="max-h-full max-w-full object-contain" />
    </picture>
  );
}

function SectionHeading({ title, action }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <h2 className="text-2xl font-semibold text-text-primary">{title}</h2>
      {action}
    </div>
  );
}

function Home() {
  const [featured, setFeatured] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [categoryVisibility, setCategoryVisibility] = useState({});
  const [categoryOrder, setCategoryOrder] = useState(DEFAULT_DEPARTMENTS);
  const { isAdmin, editMode } = useAdminAuth();
  const editable = isAdmin && editMode;
  const [content, setContent] = useState({});
  const [uploadingKey, setUploadingKey] = useState('');
  const [photoMessage, setPhotoMessage] = useState('');

  useEffect(() => {
    let alive = true;
    apiCached('/api/products?inherit=1', (response) => {
      if (!alive) return;
      setFeatured(normalizeProductCatalog(response).slice(0, 10));
      setLoadingFeatured(false);
    }).catch(() => {
      if (!alive) return;
      setFeatured([]);
      setLoadingFeatured(false);
    });
    // Same settings the Products page uses, so a category the admin hid never shows up here either.
    apiCached('/api/category-visibility', (response) => {
      if (alive) setCategoryVisibility(response || {});
    }).catch(() => {});
    apiCached('/api/content', (response) => {
      if (alive) setContent(response || {});
    }).catch(() => {});
    apiCached('/api/category-order', (response) => {
      if (alive) setCategoryOrder(response?.order?.length ? response.order : DEFAULT_DEPARTMENTS);
    }).catch(() => {});
    return () => { alive = false; };
  }, []);

  // Upload a photo, then save its address under a content key (same way the Hero photo is saved).
  const savePhoto = async (key, file) => {
    setUploadingKey(key);
    setPhotoMessage('');
    try {
      const result = await uploadImage(file);
      await api('/api/admin/content', { method: 'PUT', body: { key, value: result.url } });
      markDataChanged();
      setContent((current) => ({ ...current, [key]: result.url }));
      setPhotoMessage('Photo saved.');
    } catch {
      setPhotoMessage('Could not upload the photo. Please try again.');
    } finally {
      setUploadingKey('');
    }
  };
  const photoUrl = (key) => (content[key] ? resolveImageUrl(content[key]) : '');

  const departments = categoryOrder.filter((department) => categoryVisibility[department] !== false);

  return (
    <div>
      <Helmet>
        <title>Fazal Paint Hardware and Trolley House — D.I. Khan</title>
        <meta
          name="description"
          content="Fazal Paint Hardware and Trolley House — Dera Ismail Khan's trusted source for Master Paint, Berger Paint, and Choice Paint since 1982. Four floors of paints, tools, and hardware on Bannu Road."
        />
      </Helmet>

      <Hero />

      {/* Trust strip */}
      <section className="border-b border-border bg-white px-4 py-6 sm:px-6">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
          {TRUST_ITEMS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-3">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                <Icon size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-text-primary">{title}</span>
                <span className="block text-xs text-text-secondary">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Shop by category */}
      {departments.length > 0 && (
        <section className="bg-white px-4 py-16 sm:px-6 md:py-20">
          <div className="mx-auto max-w-7xl">
            <SectionHeading title="Shop by Category" />
            {editable && (
              <p className="mb-4 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                Edit mode: use "Replace photo" on each card. Best size: <strong>800 × 600 px (4:3)</strong>, JPG or WebP, under 300 KB. {photoMessage}
              </p>
            )}
            <div className={`grid gap-4 sm:grid-cols-2 ${departments.length > 2 ? 'lg:grid-cols-3' : ''}`}>
              {departments.map((department) => {
                const info = DEPARTMENT_INFO[department] || { slug: department.toLowerCase().replace(/\s+/g, '-'), title: department, text: 'Browse the range', icon: Store };
                const Icon = info.icon;
                const key = `home_category_image_${info.slug}`;
                const inner = (
                  <>
                    <span className="min-w-0">
                      <span className="block text-lg font-semibold text-text-primary">{info.title}</span>
                      <span className="mt-1 block text-sm text-text-secondary">{info.text}</span>
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600">
                        Browse <ArrowRight size={15} />
                      </span>
                    </span>
                    <span className="flex flex-shrink-0 flex-col items-center gap-2">
                      {/* TODO: replace with real photo — upload it here in admin edit mode (800x600) or add /public/categories/{info.slug}.webp */}
                      <ImageSlot src={photoUrl(key)} fallbackSrc={`/categories/${info.slug}.webp`} alt={info.title} fit="object-cover" className="aspect-[4/3] w-32 rounded-lg sm:w-40">
                        <Icon size={28} />
                      </ImageSlot>
                      {editable && <UploadButton label="Replace photo" busy={uploadingKey === key} onFile={(file) => savePhoto(key, file)} />}
                    </span>
                  </>
                );
                const cardClass = 'flex items-center justify-between gap-4 rounded-xl border border-border bg-primary-50/60 p-5 shadow-sm transition-shadow hover:shadow-md';
                return (
                  <Reveal key={department}>
                    {editable ? (
                      <div className={cardClass}>{inner}</div>
                    ) : (
                      <Link to={`/products?category=${encodeURIComponent(department)}`} className={cardClass}>
                        {inner}
                      </Link>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Helpful tools */}
      <section className="bg-bg-light px-4 py-14 sm:px-6 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {TOOL_TILES.map(({ to, icon: Icon, title, text, tint }) => (
              <Link key={to} to={to} className="group rounded-xl border border-border bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
                <span className={`flex h-10 w-10 items-center justify-center rounded-lg ${tint}`}>
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <span className="mt-3 block text-sm font-semibold text-text-primary">{title}</span>
                <span className="mt-0.5 block text-xs leading-5 text-text-secondary">{text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-white px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Featured Products"
            action={
              <Link to="/products" className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700">
                View all <ArrowRight size={15} />
              </Link>
            }
          />
          {loadingFeatured ? (
            <Carousel>
              {Array.from({ length: 4 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </Carousel>
          ) : featured.length > 0 ? (
            <Carousel>
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </Carousel>
          ) : (
            <p className="text-sm text-text-secondary">Products are being updated. Please check back shortly.</p>
          )}
        </div>
      </section>

      {/* Brands */}
      <section className="bg-bg-light px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Our Brands"
            action={
              <Link to="/brands" className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700">
                All brands <ArrowRight size={15} />
              </Link>
            }
          />
          {editable && (
            <p className="mb-4 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
              Edit mode: each brand has a <strong>Desktop</strong> and a <strong>Mobile</strong> photo. Desktop: <strong>800 × 240 px (10:3)</strong>. Mobile: <strong>400 × 300 px (4:3)</strong>. PNG or WebP with a transparent background works best. {photoMessage}
            </p>
          )}
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {BRAND_TILES.map((brand) => {
              const desktopKey = `home_brand_${brand.slug}_desktop`;
              const mobileKey = `home_brand_${brand.slug}_mobile`;
              const desktopSrc = photoUrl(desktopKey) || photoUrl(mobileKey) || `/brands/${brand.slug}.webp`;
              const mobileSrc = photoUrl(mobileKey) || photoUrl(desktopKey) || `/brands/${brand.slug}.webp`;
              const tileClass = 'flex flex-col items-stretch rounded-xl border border-border bg-white p-2 shadow-sm transition-shadow hover:shadow-md sm:p-4';
              const visual = (
                <>
                  {/* TODO: replace with real photo — upload in admin edit mode: Desktop 800x240, Mobile 400x300 */}
                  <span className="flex h-16 items-center justify-center sm:h-24">
                    <BrandImage mobileSrc={mobileSrc} desktopSrc={desktopSrc} label={brand.label} />
                  </span>
                  {editable && (
                    <span className="mt-2 flex flex-col items-center gap-1">
                      <UploadButton label="Desktop photo" busy={uploadingKey === desktopKey} onFile={(file) => savePhoto(desktopKey, file)} />
                      <UploadButton label="Mobile photo" busy={uploadingKey === mobileKey} onFile={(file) => savePhoto(mobileKey, file)} />
                    </span>
                  )}
                </>
              );
              return editable ? (
                <div key={brand.name} className={tileClass}>{visual}</div>
              ) : (
                <Link key={brand.name} to={`/products?brand=${encodeURIComponent(brand.name)}`} className={tileClass}>
                  {visual}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Branches / contact */}
      <section id="location" className="bg-white px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 max-w-2xl">
            <EditableText id="home_location_title" as="h2" className="text-2xl font-semibold text-text-primary">Visit Our Branches</EditableText>
            <EditableText id="home_location_desc" as="p" className="mt-2 text-sm leading-6 text-text-secondary">
              Both branches are on Bannu Road, Dera Ismail Khan. Call or WhatsApp us for quick stock confirmations.
            </EditableText>
            <p className="mt-1 text-sm text-text-secondary">{SHOP.hours}</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="grid content-start gap-4">
              {BRANCHES.map((branch) => (
                <Reveal key={branch.id} className="rounded-xl border border-border bg-white p-5 shadow-sm">
                  <h3 className="text-base font-semibold text-text-primary">{branch.name}</h3>
                  <p className="mt-1 flex items-start gap-2 text-sm text-text-secondary">
                    <MapPin size={16} className="mt-0.5 flex-shrink-0 text-primary-600" />
                    {branch.landmark}, Bannu Road
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    <a href={branch.mobileHref} className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary-600 px-2 py-2.5 text-xs font-semibold text-white hover:bg-primary-700 sm:text-sm">
                      <Phone size={15} /> Call
                    </a>
                    <a href={branch.landlineHref} className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-white px-2 py-2.5 text-xs font-semibold text-text-primary hover:bg-bg-light sm:text-sm">
                      <Phone size={15} /> Landline
                    </a>
                    <a href={branch.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-white px-2 py-2.5 text-xs font-semibold text-text-primary hover:bg-bg-light sm:text-sm">
                      <MessageSquare size={15} /> WhatsApp
                    </a>
                  </div>
                </Reveal>
              ))}
              <a
                href="https://www.google.com/maps/place/RWR6%2BWH4+Fazal+paint+store,+Bannu+Road,+Dera+Ismail+Khan,+Pakistan/@31.8422554,70.9114546,16z/data=!4m6!3m5!1s0x39266faa94b2fcc3:0xdd332b314b46613a!8m2!3d31.8422554!4d70.9114546!16s%2Fg%2F11kqrg2wkh?utm_campaign=ml-ardi&g_ep=Eg1tbF8yMDI2MDYyOV8wIJvbDyoASAJQAQ%3D%3D"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center rounded-lg border border-primary-600 px-5 py-2.5 text-sm font-semibold text-primary-600 hover:bg-primary-50"
              >
                Get directions
              </a>
            </div>
            <Reveal className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
              <iframe
                title="Fazal Paint Hardware location"
                src="https://www.google.com/maps?cid=15939130996910612794&output=embed"
                className="h-80 w-full border-0 lg:h-full lg:min-h-[22rem]"
                loading="lazy"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quotation CTA band */}
      <section className="bg-primary-700 px-4 py-14 text-center text-white sm:px-6">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-semibold">Need a bulk order or quotation?</h2>
          <p className="mt-2 text-sm text-primary-100">Send us your requirement and our team will get back to you.</p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/account" className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary-900 hover:bg-primary-50">
              Request a Quote
            </Link>
            <a href={SHOP.whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-lg border border-white/70 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10">
              WhatsApp {SHOP.whatsappDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

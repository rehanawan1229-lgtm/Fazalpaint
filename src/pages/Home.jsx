import { Helmet } from 'react-helmet-async';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, ImageOff } from '../components/icons';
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
  Paint: { slug: 'paint', title: 'Paint', text: 'Master, Berger and Choice paints for walls, wood and metal.' },
  Hardware: { slug: 'hardware', title: 'Hardware and tools', text: 'Tools, fittings and trolleys for builders, workshops and farms.' },
  'Paint Additives': { slug: 'paint-additives', title: 'Paint additives', text: 'Primers, putty and finishing supplies.' }
};

const TOOL_ROWS = [
  { to: '/paint-calculator', title: 'Paint calculator', text: 'How many litres do I need for this room?' },
  { to: '/colours', title: 'Colour shade card', text: 'Every shade we stock, with its name and code.' },
  { to: '/colour-ideas', title: 'Colour ideas', text: 'Room palettes made from shades in stock.' },
  { to: '/paint-guide', title: 'Paint guide', text: 'Preparation, priming and coats, step by step.' },
  { to: '/bulk-orders', title: 'Bulk orders', text: 'Quotations for projects, shops and farms.' },
  { to: '/how-to-order', title: 'How to order', text: 'From choosing a product to delivery.' }
];

const BRAND_TILES = [
  { name: 'Master Paints', slug: 'master', label: 'Master' },
  { name: 'Berger Paints', slug: 'berger', label: 'Berger' },
  { name: 'Choice Paints', slug: 'choice', label: 'Choice' }
];

const FACTS = [
  { label: 'Serving Dera Ismail Khan', value: 'Since 1982' },
  { label: 'Both on Bannu Road', value: '2 branches' },
  { label: 'Master, Berger, Choice', value: '3 paint brands' },
  { label: 'Delivery', value: 'All Pakistan' }
];

// Shows the photo the admin uploaded, else a file from /public, else a neat grey box (never a broken image).
function ImageSlot({ src, fallbackSrc, alt, className = '', fit = 'object-contain', children }) {
  const [failedSrc, setFailedSrc] = useState('');
  const current = src && failedSrc !== src ? src : fallbackSrc && failedSrc !== fallbackSrc ? fallbackSrc : '';
  if (!current) {
    return (
      <div className={`flex items-center justify-center bg-sand text-text-muted ${className}`} aria-hidden="true">
        {children || <ImageOff size={22} />}
      </div>
    );
  }
  return <img src={current} alt={alt} loading="lazy" decoding="async" onError={() => setFailedSrc(current)} className={`${fit} ${className}`} />;
}

// Admin edit mode only: a small "replace photo" button.
function UploadButton({ label, busy, onFile }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-dashed border-amber-400 bg-surface px-2 py-1 text-[11px] font-medium text-text-primary hover:bg-amber-50">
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
  if (failedKey === key) return <span className="font-heading text-xl font-semibold text-primary-900 sm:text-3xl">{label}</span>;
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
      <h2 className="font-heading text-3xl font-semibold text-text-primary sm:text-4xl">{title}</h2>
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
        <title>Fazal Paint Hardware and Trolley House | D.I. Khan</title>
        <meta
          name="description"
          content="Fazal Paint Hardware and Trolley House: Dera Ismail Khan's source for Master Paint, Berger Paint, and Choice Paint since 1982. Four floors of paints, tools, and hardware on Bannu Road."
        />
      </Helmet>

      <Hero />

      {/* Facts */}
      <section className="border-b border-border bg-paper px-4 sm:px-6">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border lg:grid-cols-4">
          {FACTS.map((fact, index) => (
            <div key={fact.value} className={`px-4 py-6 sm:px-6 ${index === 0 ? 'pl-0' : ''} ${index === 2 ? 'max-lg:border-t max-lg:border-border max-lg:pl-0' : ''} ${index === 3 ? 'max-lg:border-t max-lg:border-border' : ''}`}>
              <dd className="font-heading text-2xl font-semibold text-text-primary sm:text-3xl">{fact.value}</dd>
              <dt className="mt-0.5 text-sm text-text-secondary">{fact.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Shop by category: an index of the departments, each with its own photo */}
      {departments.length > 0 && (
        <section className="bg-paper px-4 py-16 sm:px-6 md:py-20">
          <div className="mx-auto max-w-7xl">
            <SectionHeading title="Shop by category" />
            {editable && (
              <p className="mb-4 border border-dashed border-amber-400 px-3 py-2 text-sm text-amber-800">
                Edit mode: use "Replace photo" on each row. Best size: <strong>800 x 600 px (4:3)</strong>, JPG or WebP, under 300 KB. {photoMessage}
              </p>
            )}
            <ul className="divide-y divide-border border-y border-border">
              {departments.map((department, index) => {
                const info = DEPARTMENT_INFO[department] || { slug: department.toLowerCase().replace(/\s+/g, '-'), title: department, text: 'Browse the range.' };
                const key = `home_category_image_${info.slug}`;
                const inner = (
                  <>
                    <span className="font-heading text-3xl font-semibold text-primary-600 sm:text-4xl">{String(index + 1).padStart(2, '0')}</span>
                    <span className="min-w-0">
                      <span className="block font-heading text-2xl font-semibold text-text-primary sm:text-3xl">{info.title}</span>
                      <span className="mt-1 block max-w-md text-base text-text-secondary">{info.text}</span>
                      <span className="mt-3 inline-flex items-center gap-2 text-base font-semibold text-primary-600">
                        Browse <ArrowRight size={18} />
                      </span>
                    </span>
                    <span className="flex flex-col items-start gap-2">
                      {/* TODO: replace with real photo: upload it here in admin edit mode (800x600) or add /public/categories/{info.slug}.webp */}
                      <ImageSlot src={photoUrl(key)} fallbackSrc={`/categories/${info.slug}.webp`} alt={info.title} fit="object-cover" className="aspect-[4/3] w-full rounded-lg sm:w-64" />
                      {editable && <UploadButton label="Replace photo" busy={uploadingKey === key} onFile={(file) => savePhoto(key, file)} />}
                    </span>
                  </>
                );
                const rowClass = 'grid items-center gap-4 py-7 sm:grid-cols-[5rem_minmax(0,1fr)_16rem] sm:gap-8';
                return (
                  <li key={department}>
                    {editable ? (
                      <div className={rowClass}>{inner}</div>
                    ) : (
                      <Link to={`/products?category=${encodeURIComponent(department)}`} className={`${rowClass} transition-colors hover:bg-sand`}>
                        {inner}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* Planning tools: a plain list, not a grid of cards */}
      <section className="bg-sand px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Plan your job" />
          <ul className="grid border-t border-border sm:grid-cols-2 sm:gap-x-12">
            {TOOL_ROWS.map(({ to, title, text }) => (
              <li key={to} className="border-b border-border">
                <Link to={to} className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-primary-600">
                  <span>
                    <span className="block font-heading text-xl font-semibold text-text-primary">{title}</span>
                    <span className="block text-base text-text-secondary">{text}</span>
                  </span>
                  <ArrowRight size={18} className="flex-shrink-0 text-primary-600" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-paper px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Featured products"
            action={
              <Link to="/products" className="inline-flex items-center gap-2 text-base font-semibold text-primary-600 hover:text-primary-700">
                View all <ArrowRight size={18} />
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
            <p className="text-base text-text-secondary">Products are being updated. Please check back shortly.</p>
          )}
        </div>
      </section>

      {/* Brands */}
      <section className="bg-sand px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Our brands"
            action={
              <Link to="/brands" className="inline-flex items-center gap-2 text-base font-semibold text-primary-600 hover:text-primary-700">
                All brands <ArrowRight size={18} />
              </Link>
            }
          />
          {editable && (
            <p className="mb-4 border border-dashed border-amber-400 px-3 py-2 text-sm text-amber-800">
              Edit mode: each brand has a <strong>Desktop</strong> and a <strong>Mobile</strong> photo. Desktop: <strong>800 x 240 px (10:3)</strong>. Mobile: <strong>400 x 300 px (4:3)</strong>. PNG or WebP with a transparent background works best. {photoMessage}
            </p>
          )}
          <div className="grid grid-cols-3 divide-x divide-border border-y border-border">
            {BRAND_TILES.map((brand) => {
              const desktopKey = `home_brand_${brand.slug}_desktop`;
              const mobileKey = `home_brand_${brand.slug}_mobile`;
              const desktopSrc = photoUrl(desktopKey) || photoUrl(mobileKey) || `/brands/${brand.slug}.webp`;
              const mobileSrc = photoUrl(mobileKey) || photoUrl(desktopKey) || `/brands/${brand.slug}.webp`;
              const cellClass = 'flex flex-col items-stretch px-2 py-4 transition-colors sm:px-6 sm:py-6';
              const visual = (
                <>
                  {/* TODO: replace with real photo: upload in admin edit mode (Desktop 800x240, Mobile 400x300) */}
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
                <div key={brand.name} className={cellClass}>{visual}</div>
              ) : (
                <Link key={brand.name} to={`/products?brand=${encodeURIComponent(brand.name)}`} className={`${cellClass} hover:bg-paper`}>
                  {visual}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Branches */}
      <section id="location" className="bg-paper px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <EditableText id="home_location_title" as="h2" className="font-heading text-3xl font-semibold text-text-primary">Visit our branches</EditableText>
            <EditableText id="home_location_desc" as="p" className="mt-2 text-base leading-7 text-text-secondary">
              Both branches are on Bannu Road, Dera Ismail Khan. Call or WhatsApp us for quick stock confirmations.
            </EditableText>
            <p className="mt-1 text-base text-text-secondary">{SHOP.hours}</p>
          </div>
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
              {BRANCHES.map((branch) => (
                <div key={branch.id} className="border-t border-border pt-5">
                  <h3 className="font-heading text-2xl font-semibold text-text-primary">{branch.name}</h3>
                  <p className="mt-1 text-base text-text-secondary">{branch.landmark}, Bannu Road</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a href={branch.mobileHref} className="inline-flex rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover">Call</a>
                    <a href={branch.landlineHref} className="inline-flex rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-sand">Landline</a>
                    <a href={branch.whatsappHref} target="_blank" rel="noreferrer" className="inline-flex rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:bg-sand">WhatsApp</a>
                  </div>
                </div>
              ))}
              <a
                href="https://www.google.com/maps/place/RWR6%2BWH4+Fazal+paint+store,+Bannu+Road,+Dera+Ismail+Khan,+Pakistan/@31.8422554,70.9114546,16z/data=!4m6!3m5!1s0x39266faa94b2fcc3:0xdd332b314b46613a!8m2!3d31.8422554!4d70.9114546!16s%2Fg%2F11kqrg2wkh?utm_campaign=ml-ardi&g_ep=Eg1tbF8yMDI2MDYyOV8wIJvbDyoASAJQAQ%3D%3D"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit self-start rounded-lg border border-accent px-5 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-primary-50"
              >
                Get directions
              </a>
            </div>
            <div className="overflow-hidden border border-border bg-surface">
              <iframe
                title="Fazal Paint Hardware location"
                src="https://www.google.com/maps?cid=15939130996910612794&output=embed"
                className="h-80 w-full border-0 lg:h-full lg:min-h-[22rem]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quotation band */}
      <section className="bg-primary-900 px-4 py-14 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="font-heading text-3xl font-semibold text-white">Need a bulk order or quotation?</h2>
            <p className="mt-2 text-base text-primary-100">Send us your requirement and our team will get back to you.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/bulk-orders" className="inline-flex items-center justify-center rounded-lg bg-surface px-6 py-3 text-base font-semibold text-primary-900 transition-colors hover:bg-primary-50">
              Request a Quote
            </Link>
            <a href={SHOP.whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-lg border border-primary-200 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10">
              WhatsApp {SHOP.whatsappDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

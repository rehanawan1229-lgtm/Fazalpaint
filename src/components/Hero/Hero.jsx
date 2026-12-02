import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { api, apiCached, uploadImage, markDataChanged } from '../../lib/adminApi';

const defaultHeroTexts = [
  { label: 'Trusted Since 1982' },
  { label: 'Master Paint. Berger Paint. Choice Paint. All Under One Roof.' },
  { label: 'Four Floors of Hardware, One Address in D.I. Khan' },
  { label: 'Everything Your Project Needs — Shop Now' }
];

function Hero() {
  const { isAdmin, editMode } = useAdminAuth();
  const [heroContent, setHeroContent] = useState({});
  const [heroTexts, setHeroTexts] = useState(defaultHeroTexts);
  const [editingTextIndex, setEditingTextIndex] = useState(null);
  const [draftText, setDraftText] = useState('');
  const [heroPosition, setHeroPosition] = useState('center center');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let alive = true;
    const applyContent = (content) => {
      if (!alive) return;
      setHeroContent(content || {});
      const savedTexts = defaultHeroTexts.map((item, index) => ({
        ...item,
        label: content?.[`hero_text_${index}`] || item.label
      }));
      setHeroTexts(savedTexts);
      if (content?.hero_image_position) {
        setHeroPosition(content.hero_image_position);
      }
    };

    // SPEED: paint from the saved copy instantly, refresh in the background.
    apiCached('/api/content', applyContent).catch(() => {
      if (alive) setHeroTexts(defaultHeroTexts);
    });

    return () => { alive = false; };
  }, []);

  const handleHeroTextSave = async (index, value) => {
    if (!isAdmin) return;
    const normalized = value.trim() || defaultHeroTexts[index].label;
    try {
      await api('/api/admin/content', { method: 'PUT', body: { key: `hero_text_${index}`, value: normalized } });
      markDataChanged();
      setHeroTexts((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, label: normalized } : item));
      setEditingTextIndex(null);
      setDraftText('');
    } catch {
      setMessage('Unable to save hero text');
    }
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const result = await uploadImage(file);
      await api('/api/admin/content', { method: 'PUT', body: { key: 'hero_image_url', value: result.url } });
      markDataChanged();
      setHeroContent((current) => ({ ...current, hero_image_url: result.url }));
      setMessage('Hero photo updated');
    } catch {
      setMessage('Unable to upload hero image');
    } finally {
      setUploadingImage(false);
      event.target.value = '';
    }
  };

  const handlePositionDrag = (event, boundsElement) => {
    if (!boundsElement || !isAdmin || !editMode) return;
    const rect = boundsElement.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const nextPosition = `${Math.max(0, Math.min(100, x)).toFixed(0)}% ${Math.max(0, Math.min(100, y)).toFixed(0)}%`;
    setHeroPosition(nextPosition);
  };

  const saveHeroPosition = async () => {
    if (!isAdmin || !editMode) return;
    try {
      await api('/api/admin/content', { method: 'PUT', body: { key: 'hero_image_position', value: heroPosition } });
      markDataChanged();
      setMessage('Hero image position saved');
    } catch {
      setMessage('Unable to save hero position');
    }
  };

  // Two prepared banner images live in /public: hero-banner.jpg (desktop/wide)
  // and hero-banner-for-mobile.jpg (pre-cropped for narrow screens). If the
  // admin has uploaded a custom photo via "Replace Photo", that one photo is
  // used everywhere (there's only one upload slot) — otherwise mobile and
  // desktop each get their own purpose-made image.
  const desktopImageUrl = heroContent.hero_image_url || '/hero-banner.webp';
  // Admin edit mode: each text can still be clicked and edited (same keys hero_text_0..3 as before).
  const editable = isAdmin && editMode;
  const usingDefaultPoster = !heroContent.hero_image_url;
  const renderText = (index, Tag, className) => {
    const label = heroTexts[index]?.label;
    if (editable) {
      return (
        <button
          type="button"
          className="block w-full rounded-lg border border-dashed border-amber-400 bg-black/30 px-3 py-2 text-left text-white"
          onClick={() => {
            setEditingTextIndex(index);
            setDraftText(label);
          }}
        >
          {label}
        </button>
      );
    }
    return <Tag className={className}>{label}</Tag>;
  };

  return (
    <section className="bg-white sm:px-6 sm:pt-5">
      {/* One flat blue panel: text on the left, the shop photo on the right.
          The only gradient on the site is the overlay that keeps the text readable over the photo. */}
      <div className="relative mx-auto max-w-7xl overflow-hidden bg-primary-900 text-white sm:rounded-xl">
        {/* The default poster has the shop name/phone baked into its LEFT side, so the default photo is
            zoomed toward its right (product) side. A photo uploaded by the admin is shown normally. */}
        {/* TODO: replace with real photo — upload a shop / shelf photo with "Replace Photo" (admin edit mode) */}
        <img
          src={desktopImageUrl}
          alt="Fazal Paint Hardware — paints and hardware on display"
          fetchpriority="high"
          decoding="async"
          width="1915"
          height="821"
          className={`absolute inset-0 h-full w-full object-cover opacity-40 sm:opacity-100 ${usingDefaultPoster ? 'origin-right scale-[1.75]' : ''} ${editable ? 'cursor-grab' : ''}`}
          style={{ objectPosition: usingDefaultPoster ? 'right center' : heroPosition }}
          onMouseDown={(event) => {
            if (!editable) return;
            setIsDragging(true);
            handlePositionDrag(event, event.currentTarget);
          }}
          onMouseMove={(event) => {
            if (!editable || !isDragging) return;
            handlePositionDrag(event, event.currentTarget);
          }}
          onMouseUp={() => {
            if (!editable) return;
            setIsDragging(false);
            saveHeroPosition();
          }}
          onMouseLeave={() => {
            if (!editable) return;
            if (isDragging) {
              setIsDragging(false);
              saveHeroPosition();
            }
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-900/85 to-primary-900/10" />

        {editable ? (
          <div className="absolute right-3 top-3 z-20 flex flex-wrap gap-2">
            <label className="cursor-pointer rounded-lg border border-dashed border-amber-400 bg-primary-900/90 px-3 py-2 text-xs font-semibold text-white">
              Replace Photo
              <input type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={handleImageUpload} />
            </label>
          </div>
        ) : null}

        <div className="relative z-10 max-w-xl px-5 py-12 sm:px-10 sm:py-16 lg:py-20">
          {renderText(0, 'p', 'text-sm font-medium text-primary-200')}
          <div className="mt-3">{renderText(1, 'h1', 'text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]')}</div>
          <div className="mt-4">{renderText(2, 'p', 'text-base leading-7 text-primary-100 sm:text-lg')}</div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary-900 transition-colors hover:bg-primary-50"
            >
              Shop Products
            </Link>
            <Link
              to="/account"
              className="inline-flex items-center justify-center rounded-lg border border-white/70 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Get a Quotation
            </Link>
          </div>
          <div className="mt-6">{renderText(3, 'p', 'text-sm text-primary-200')}</div>
        </div>
      </div>

      {editingTextIndex !== null ? (
        <div className="mx-auto mt-4 max-w-xl px-4">
          <input
            autoFocus
            value={draftText}
            onChange={(event) => setDraftText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                handleHeroTextSave(editingTextIndex, draftText);
              }
            }}
            onBlur={() => handleHeroTextSave(editingTextIndex, draftText)}
            className="w-full rounded-lg border border-primary-500 bg-white px-4 py-3 text-sm text-text-primary"
          />
        </div>
      ) : null}
      {message ? <p className="mx-auto mt-4 max-w-3xl px-4 text-center text-sm text-primary-700">{message}</p> : null}
      {uploadingImage ? <p className="mx-auto mt-4 max-w-3xl px-4 text-center text-sm text-primary-700">Uploading image…</p> : null}
    </section>
  );
}

export default Hero;
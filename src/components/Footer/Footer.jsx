import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PAGE_GROUPS } from '../../data/sitePages';
import { MapPin, Phone, Clock3, MessageSquare, Edit2, Check, X, Instagram, Facebook, Youtube, Music2, Eye, EyeOff } from 'lucide-react';
import { api, apiCached, markDataChanged } from '../../lib/adminApi';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { BRANCHES, SHOP } from '../../data/shopInfo';

// Every page of the website is reachable from the footer (the header only keeps the pages people use most).
// The groups come from src/data/sitePages.js, so the footer and the Sitemap page always match.
const ADMIN_LINKS = [
  { to: '/admin/products', label: 'Products' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/support', label: 'Support' },
  { to: '/admin/bulk-orders', label: 'Bulk orders' },
  { to: '/admin/tools', label: 'Tools' }
];

const footerLinkClass = 'block py-1.5 text-sm transition-colors hover:text-white';

function FooterGroup({ title, children }) {
  return (
    <div>
      <p className="text-sm font-medium text-white">{title}</p>
      <ul className="mt-3 text-primary-200">{children}</ul>
    </div>
  );
}

// FIX: Pinterest replaced with YouTube (matches how the shop actually
// promotes itself). Icons added per platform for a more polished footer.
const PLATFORM_META = {
  instagram: { label: 'Instagram', icon: Instagram },
  facebook: { label: 'Facebook', icon: Facebook },
  tiktok: { label: 'TikTok', icon: Music2 },
  youtube: { label: 'YouTube', icon: Youtube }
};
const PLATFORM_ORDER = ['instagram', 'facebook', 'tiktok', 'youtube'];

const groupItems = (title) => PAGE_GROUPS.find((group) => group.title === title)?.items || [];
const FOOTER_GROUPS = [
  { title: 'Shop', items: groupItems('Shop') },
  { title: 'Tools & guides', items: [...groupItems('Tools'), ...groupItems('Guides')] },
  { title: 'Help', items: groupItems('Help') },
  { title: 'Company', items: groupItems('Company') }
];

function Footer() {
  const { isAdmin, editMode, user } = useAdminAuth();
  // Public-facing list: only platforms the admin has left visible.
  const [socialLinks, setSocialLinks] = useState({});
  // Admin-only full list (includes hidden platforms) so edit mode can
  // still show + toggle them back on.
  const [adminSocialLinks, setAdminSocialLinks] = useState([]);
  const [editingSocial, setEditingSocial] = useState(null);
  const [editUrl, setEditUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [togglingPlatform, setTogglingPlatform] = useState(null);

  useEffect(() => {
    let alive = true;
    apiCached('/api/social-links', (data) => {
      if (alive && data) setSocialLinks(data);
    }).catch((err) => {
      console.error('Failed to load social links:', err);
    });
    return () => { alive = false; };
  }, []);

  // When an admin enters edit mode, also load the full (including hidden)
  // list so they can re-enable a platform they previously hid.
  useEffect(() => {
    if (!isAdmin || !editMode) return;
    const loadAdminSocialLinks = async () => {
      try {
        const data = await api('/api/admin/social-links');
        setAdminSocialLinks(data || []);
      } catch (err) {
        console.error('Failed to load admin social links:', err);
      }
    };
    loadAdminSocialLinks();
  }, [isAdmin, editMode]);

  const handleEditSocial = (platform, currentUrl) => {
    setEditingSocial(platform);
    setEditUrl(currentUrl || '');
  };

  const handleSaveSocial = async (platform) => {
    if (!editUrl.trim()) return;
    setLoading(true);
    try {
      await api(`/api/admin/social-links/${platform}`, { method: 'PUT', body: { url: editUrl } });
      markDataChanged();
      setSocialLinks((prev) => ({ ...prev, [platform]: editUrl }));
      setAdminSocialLinks((prev) => prev.map((row) => (row.platform === platform ? { ...row, url: editUrl } : row)));
      setEditingSocial(null);
    } catch (err) {
      console.error('Failed to save social link:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingSocial(null);
    setEditUrl('');
  };

  // NEW: admin can hide a social link from the public footer (e.g. no
  // TikTok yet) without losing the saved URL, and turn it back on later.
  const handleToggleVisibility = async (platform, nextVisible) => {
    setTogglingPlatform(platform);
    try {
      await api(`/api/admin/social-links/${platform}/visibility`, {
        method: 'PUT',
        body: { visible: nextVisible }
      });
      setAdminSocialLinks((prev) => prev.map((row) => (row.platform === platform ? { ...row, visible: nextVisible } : row)));
      setSocialLinks((prev) => {
        const updated = { ...prev };
        if (nextVisible) {
          const row = adminSocialLinks.find((entry) => entry.platform === platform);
          if (row) updated[platform] = row.url;
        } else {
          delete updated[platform];
        }
        return updated;
      });
    } catch (err) {
      console.error('Failed to toggle social link visibility:', err);
    } finally {
      setTogglingPlatform(null);
    }
  };

  // In edit mode, admins see every known platform (so hidden ones can be
  // re-enabled). Everyone else only sees platforms that are visible.
  const platformsToRender = isAdmin && editMode
    ? PLATFORM_ORDER.map((platform) => {
        const adminRow = adminSocialLinks.find((row) => row.platform === platform);
        return { platform, url: adminRow?.url || socialLinks[platform] || '', visible: adminRow ? adminRow.visible : Boolean(socialLinks[platform]) };
      })
    : PLATFORM_ORDER.filter((platform) => socialLinks[platform]).map((platform) => ({ platform, url: socialLinks[platform], visible: true }));

  const socialEditing = isAdmin && editMode;

  return (
    <footer className="bg-primary-900 text-white">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_2.75fr] lg:gap-16">
          {/* Shop details */}
          <div>
            <p className="text-lg font-semibold text-white">Fazal Paint Hardware</p>
            <p className="mt-1 text-sm text-primary-200">and Trolley House · Since 1982</p>
            <ul className="mt-6 space-y-4 text-sm text-primary-200">
              {BRANCHES.map((branch) => (
                <li key={branch.id} className="flex gap-3">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                  <span>
                    <span className="block font-medium text-white">{branch.name}</span>
                    <span className="block">{branch.landmark}</span>
                    <span className="mt-0.5 block">
                      <a href={branch.mobileHref} className="hover:text-white">{branch.mobile}</a>
                      {' · '}
                      <a href={branch.landlineHref} className="hover:text-white">{branch.landline}</a>
                    </span>
                  </span>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Clock3 size={16} className="flex-shrink-0" />
                <span>{SHOP.hours}</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageSquare size={16} className="flex-shrink-0" />
                <a href={SHOP.whatsappLink} target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp {SHOP.whatsappDisplay}</a>
              </li>
            </ul>

            {/* Social: a tidy row of icons. In admin edit mode the full editable list is shown instead. */}
            {socialEditing ? (
              <div className="mt-6">
                <p className="mb-3 text-sm font-medium text-white">Social links</p>
            <ul className="space-y-3 text-sm">
                  {platformsToRender.map(({ platform, url, visible }) => {
                    const meta = PLATFORM_META[platform];
                    const Icon = meta?.icon;
                    const linkUrl = url || 'https://example.com';
                    return (
                      <li key={platform} className="flex items-center justify-between gap-2 group">
                        {editingSocial === platform ? (
                          <div className="flex w-full gap-2">
                            <input
                              type="text"
                              value={editUrl}
                              onChange={(e) => setEditUrl(e.target.value)}
                              placeholder="Enter URL"
                              className="flex-1 rounded border border-[#F59E0B] bg-[#0B1F45] px-2 py-1 text-xs text-white"
                            />
                            <button onClick={() => handleSaveSocial(platform)} disabled={loading} className="rounded p-1 transition-colors hover:bg-[#1E3A8A]">
                              <Check size={16} className="text-[#16A34A]" />
                            </button>
                            <button onClick={handleCancelEdit} className="rounded p-1 transition-colors hover:bg-[#1E3A8A]">
                              <X size={16} className="text-[#DC2626]" />
                            </button>
                          </div>
                        ) : (
                          <>
                            <a
                              href={linkUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`flex items-center gap-2 py-1.5 transition-colors ${visible ? 'text-primary-200 hover:text-white' : 'text-primary-200/50 line-through'}`}
                            >
                              {Icon ? <Icon size={16} /> : null}
                              {meta?.label || platform}
                              {!visible && isAdmin && editMode ? <span className="text-[10px] uppercase tracking-wide text-amber-400">(hidden)</span> : null}
                            </a>
                            {isAdmin && editMode && (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleToggleVisibility(platform, !visible)}
                                  disabled={togglingPlatform === platform}
                                  title={visible ? 'Hide from public footer' : 'Show on public footer'}
                                  className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#1E3A8A] active:scale-90"
                                >
                                  {visible ? <Eye size={16} className="text-primary-200" /> : <EyeOff size={16} className="text-amber-400" />}
                                </button>
                                <button type="button" onClick={() => handleEditSocial(platform, url)} className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#1E3A8A] active:scale-90">
                                  <Edit2 size={16} className="text-primary-200" />
                                </button>
                              </div>
                            )}
                          </>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : platformsToRender.length > 0 ? (
              <div className="mt-6 flex gap-2">
                {platformsToRender.map(({ platform, url }) => {
                  const meta = PLATFORM_META[platform];
                  const Icon = meta?.icon;
                  return (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={meta?.label || platform}
                      title={meta?.label || platform}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-primary-200 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      {Icon ? <Icon size={17} strokeWidth={1.8} /> : null}
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>

          {/* All pages */}
          <div className="grid grid-cols-2 content-start gap-x-8 gap-y-9 sm:grid-cols-4">
            {FOOTER_GROUPS.map((group) => (
              <FooterGroup key={group.title} title={group.title}>
                {group.items.map(({ to, label }) => (
                  <li key={to}><Link to={to} className={footerLinkClass}>{label}</Link></li>
                ))}
                {group.title === 'Company' && (
                  <>
                    {user ? (
                      <li><Link to="/account" className={footerLinkClass}>My account</Link></li>
                    ) : (
                      <li>
                        <button type="button" onClick={() => window.dispatchEvent(new Event('open-auth-modal'))} className={`${footerLinkClass} w-full text-left`}>
                          Login / Sign up
                        </button>
                      </li>
                    )}
                    <li><Link to="/checkout" className={footerLinkClass}>Checkout</Link></li>
                  </>
                )}
              </FooterGroup>
            ))}
          </div>
        </div>

        {isAdmin ? (
          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/10 pt-5 text-sm text-primary-200">
            <span className="font-medium text-white">Admin</span>
            {ADMIN_LINKS.map((item) => (
              <Link key={item.to} to={item.to} className="py-1 transition-colors hover:text-white">{item.label}</Link>
            ))}
          </div>
        ) : null}

        <div className="mt-8 flex flex-col gap-1 border-t border-white/10 pt-6 text-xs text-primary-200 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Fazal Paint Hardware and Trolley House. All rights reserved.</span>
          <span>Bannu Road, Dera Ismail Khan</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

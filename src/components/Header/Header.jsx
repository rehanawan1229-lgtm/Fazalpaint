import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ShoppingCart, MessageSquare, UserCircle2, Home as HomeIcon, Package, Palette, Calculator, PackageSearch, Phone, BadgeCheck, Boxes, BookOpen, Info, HelpCircle, Truck, LifeBuoy, MapPin, LogOut, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../Cart/useCart';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import AuthModal from '../AuthModal';

// Only the pages people need all the time live in the header. Everything else is in the "More" menu and the footer.
const navItems = [
  { label: 'Home', to: '/', icon: HomeIcon },
  { label: 'Products', to: '/products', icon: Package },
  { label: 'Colours', to: '/colours', icon: Palette },
  { label: 'Calculator', to: '/paint-calculator', icon: Calculator },
  { label: 'Track Order', short: 'Track', to: '/track-order', icon: PackageSearch },
  { label: 'Contact', to: '/contact', icon: Phone }
];

const moreItems = [
  { label: 'Brands', to: '/brands', icon: BadgeCheck },
  { label: 'Bulk Orders', to: '/bulk-orders', icon: Boxes },
  { label: 'Paint Guide', to: '/paint-guide', icon: BookOpen },
  { label: 'Branches', to: '/branches', icon: MapPin },
  { label: 'Delivery', to: '/delivery', icon: Truck },
  { label: 'Help Centre', to: '/help', icon: LifeBuoy },
  { label: 'FAQ', to: '/faq', icon: HelpCircle },
  { label: 'About Us', to: '/about', icon: Info }
];

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const { itemCount, openCart } = useCart();
  const { isAdmin, user, logout } = useAdminAuth();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openLogin = () => {
    setAuthMode('login');
    setAuthOpen(true);
  };

  // Lets other parts of the app (e.g. the wishlist heart on a product
  // card) ask the header to open the login modal for a guest, without
  // needing to lift auth-modal state up through every component.
  useEffect(() => {
    const handler = () => openLogin();
    window.addEventListener('open-auth-modal', handler);
    return () => window.removeEventListener('open-auth-modal', handler);
  }, []);

  const openSignup = () => {
    setAuthMode('signup');
    setAuthOpen(true);
  };

  return (
    // STABILITY FIX: the header used to SHRINK when you scrolled (smaller padding and
    // a smaller logo). Because it sits in the page flow, that moved everything below it
    // up and down, which made the page shake near the top. It now keeps ONE fixed height
    // (72px) and only its background/shadow change, so nothing can jump.
    <header className={`sticky top-0 z-40 border-b border-border bg-white transition-shadow duration-200 ${isScrolled ? 'shadow-soft' : ''}`}>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-3 text-sm font-semibold text-text-primary">
          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-white">
            {logoLoaded ? (
              <img
                src="/logo.webp"
                width="224"
                height="233"
                alt="Fazal Paint Hardware logo"
                className="h-full w-full object-contain"
                onError={() => setLogoLoaded(false)}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-lg bg-accent text-2xl font-semibold text-white">
                F
              </div>
            )}
          </div>
          <div className="hidden min-w-0 flex-col sm:flex lg:hidden xl:flex">
            <span className="text-base normal-case">Fazal Paint Hardware</span>
            <span className="text-xs text-text-secondary">Since 1982, D.I. Khan</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `nav-underline whitespace-nowrap text-sm font-semibold ${isActive ? 'is-active text-accent' : 'text-text-primary hover:text-accent'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {user ? (
            <NavLink
              to="/account"
              className={({ isActive }) =>
                `nav-underline text-sm font-semibold ${isActive ? 'is-active text-accent' : 'text-text-primary hover:text-accent'}`
              }
            >
              My Account
            </NavLink>
          ) : null}
          {isAdmin ? (
            <NavLink
              to="/admin/products"
              className={({ isActive }) =>
                `nav-underline text-sm font-semibold ${isActive ? 'is-active text-accent' : 'text-text-primary hover:text-accent'}`
              }
            >
              Admin
            </NavLink>
          ) : null}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <button
              type="button"
              onClick={logout}
              className="hidden items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm font-semibold text-text-primary transition-colors hover:bg-bg-light lg:flex"
            >
              <UserCircle2 size={18} />
              Logout
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={openLogin}
                className="hidden rounded-lg border border-border bg-white px-3 py-2 text-sm font-semibold text-text-primary transition-colors hover:bg-bg-light lg:block"
              >
                Login
              </button>
              <button
                type="button"
                onClick={openSignup}
                className="hidden rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover lg:block"
              >
                Sign Up
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => window.open('https://wa.me/923429085556', '_blank')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-white text-text-primary transition-colors hover:bg-bg-light focus:outline-none"
            aria-label="WhatsApp contact"
          >
            <MessageSquare size={20} />
          </button>
          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-white text-text-primary transition-colors hover:bg-bg-light"
            aria-label="Open cart"
          >
            <ShoppingCart size={20} />
            {itemCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
                {itemCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-white text-text-primary lg:hidden"
            aria-label="Open navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Phones: the main pages are always visible (icon + short label), no need to open the menu */}
      <nav aria-label="Main pages" className="no-scrollbar flex overflow-x-auto border-t border-border bg-white px-1.5 py-1 lg:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-lg px-0.5 py-1.5 text-[10px] font-medium transition-colors ${isActive ? 'bg-primary-50 text-primary-700' : 'text-text-secondary'}`
              }
            >
              <Icon size={18} strokeWidth={1.8} />
              <span className="whitespace-nowrap">{item.short || item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="max-h-[calc(100dvh-130px)] overflow-y-auto overscroll-contain border-t border-border bg-white lg:hidden"
          >
            <div className="px-4 py-4">
              <p className="px-1 text-xs font-medium text-text-muted">More pages</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {moreItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink key={item.to} to={item.to} onClick={() => setMobileOpen(false)} className={({ isActive }) => `flex items-center gap-2.5 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${isActive ? 'bg-primary-50 text-primary-700' : 'bg-bg-light text-text-primary hover:bg-primary-50'}`}>
                      <Icon size={18} strokeWidth={1.8} className="flex-shrink-0 text-primary-600" />
                      {item.label}
                    </NavLink>
                  );
                })}
              </div>

              <div className="mt-4 space-y-2 border-t border-border pt-4">
                {user ? (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <NavLink to="/account" onClick={() => setMobileOpen(false)} className={({ isActive }) => `flex items-center gap-2.5 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${isActive ? 'bg-primary-50 text-primary-700' : 'bg-bg-light text-text-primary hover:bg-primary-50'}`}>
                        <UserCircle2 size={18} strokeWidth={1.8} className="flex-shrink-0 text-primary-600" />
                        My Account
                      </NavLink>
                      {isAdmin ? (
                        <NavLink to="/admin/products" onClick={() => setMobileOpen(false)} className={({ isActive }) => `flex items-center gap-2.5 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${isActive ? 'bg-primary-50 text-primary-700' : 'bg-bg-light text-text-primary hover:bg-primary-50'}`}>
                          <ShieldCheck size={18} strokeWidth={1.8} className="flex-shrink-0 text-primary-600" />
                          Admin
                        </NavLink>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={() => { logout(); setMobileOpen(false); }}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-medium text-text-secondary hover:bg-bg-light"
                    >
                      <LogOut size={16} strokeWidth={1.8} /> Logout
                    </button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => { openLogin(); setMobileOpen(false); }}
                      className="rounded-lg border border-border bg-white px-4 py-2.5 text-sm font-medium text-text-primary hover:bg-bg-light"
                    >
                      Login
                    </button>
                    <button
                      type="button"
                      onClick={() => { openSignup(); setMobileOpen(false); }}
                      className="rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                    >
                      Sign Up
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} initialMode={authMode} />
    </header>
  );
}

export default Header;

import { useEffect, useState } from 'react';
import logoAnimation from '../../assets/logo_animation.gif';
import { Link, NavLink } from 'react-router-dom';
import { Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../i18n';
import { readBookings, subscribeBookings } from '../utils/helpers';

const NAV_LINKS = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.providers', to: '/providers' },
  { key: 'nav.myBookings', to: '/my-bookings' },
];

// Top navigation bar with Sahulat logo, links, English/Urdu toggle, and mobile menu
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [bookingCount, setBookingCount] = useState(() => readBookings().length);
  const [isDark, setIsDark] = useState(() => {
    try { return localStorage.getItem('sahulat_theme') === 'dark'; } catch { return false; }
  });
  const { lang, toggleLanguage, t } = useLanguage();
  const desktopNavClass = lang === 'ur' ? 'lg:flex' : 'md:flex';
  const mobileNavClass = lang === 'ur' ? 'lg:hidden' : 'md:hidden';

  useEffect(() => subscribeBookings(() => setBookingCount(readBookings().length)), []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try { localStorage.setItem('sahulat_theme', isDark ? 'dark' : 'light'); } catch { /* Ignore storage write errors */ }
  }, [isDark]);

  function getNavLinkClass({ isActive }) {
    const base =
      'inline-flex min-h-[40px] items-center rounded-md px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue';
    return isActive
      ? `${base} bg-mint text-sahulat-green`
      : `${base} text-ink hover:bg-mint hover:text-sahulat-green`;
  }

  return (
    <header
      className="w-full max-w-full border-b border-slate-200 bg-page"
      onKeyDown={(e) => e.key === 'Escape' && setIsMenuOpen(false)}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex min-h-[44px] min-w-0 shrink-0 items-center gap-2 rounded-lg px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue"
        >
          <img src={logoAnimation} alt="" className="h-14 w-14 shrink-0 object-contain" />
          <span className="whitespace-nowrap text-lg font-bold text-ink sm:text-xl">
            {t('brand')}
          </span>
        </Link>

        <nav aria-label="Main navigation" className={`hidden flex-1 items-center justify-center gap-1 ${desktopNavClass}`}>
          {NAV_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={getNavLinkClass}>
              {t(item.key)}
              {item.to === '/my-bookings' && bookingCount > 0 && (
                <span className="ms-2 inline-flex min-w-6 items-center justify-center rounded-full bg-sahulat-green px-1.5 py-0.5 text-xs font-bold text-white" aria-label={t('header.bookingCount', { count: bookingCount })}>
                  {bookingCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden min-h-[40px] items-center gap-2 px-2 text-sm font-semibold text-ink sm:flex">
            <span className="h-2 w-2 rounded-full bg-fresh-green shadow-[0_0_0_3px_rgba(46,155,79,0.12)]" aria-hidden="true" />
            <span>{t('header.cityLabel')}</span>
          </div>
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label={isDark ? t('header.lightMode') : t('header.darkMode')}
            aria-pressed={isDark}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-slate-200 bg-white p-2 text-ink transition-colors hover:bg-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue"
          >
            {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t('header.langToggleAria')}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-sahulat-blue transition-colors hover:bg-sahulat-blue/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue"
          >
            <Languages className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('header.langToggleLabel')}</span>
          </button>

          <button
            type="button"
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 p-2 text-ink hover:bg-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue ${mobileNavClass}`}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? t('header.closeMenu') : t('header.openMenu')}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={`border-t border-slate-200 bg-white px-4 py-4 ${mobileNavClass}`}
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={getNavLinkClass}
                onClick={() => setIsMenuOpen(false)}
              >
                {t(item.key)}
                {item.to === '/my-bookings' && bookingCount > 0 && (
                  <span className="ms-2 inline-flex min-w-6 items-center justify-center rounded-full bg-sahulat-green px-1.5 py-0.5 text-xs font-bold text-white" aria-label={t('header.bookingCount', { count: bookingCount })}>
                    {bookingCount}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;

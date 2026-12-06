import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Languages, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n';

const NAV_LINKS = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.providers', to: '/providers' },
  { key: 'nav.myBookings', to: '/my-bookings' },
];

// Top navigation bar with Sahulat logo, links, English/Urdu toggle, and mobile menu
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toggleLanguage, t } = useLanguage();

  function getNavLinkClass({ isActive }) {
    const base =
      'inline-flex min-h-[44px] items-center rounded-lg px-4 py-2 text-base font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-green';
    return isActive
      ? `${base} bg-mint text-sahulat-green`
      : `${base} text-ink hover:bg-mint hover:text-sahulat-green`;
  }

  return (
    <header
      className="w-full max-w-full border-b border-slate-200 bg-white"
      onKeyDown={(e) => e.key === 'Escape' && setIsMenuOpen(false)}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 md:px-8">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center rounded-lg px-2 py-2 text-2xl font-bold text-sahulat-green focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-green"
        >
          {t('brand')}
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={getNavLinkClass}>
              {t(item.key)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t('header.langToggleAria')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-sahulat-blue/30 bg-white px-4 py-2 text-base font-semibold text-sahulat-blue transition-colors hover:bg-sahulat-blue/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue"
          >
            <Languages className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('header.langToggleLabel')}</span>
          </button>

          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-slate-200 p-2 text-ink hover:bg-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-green md:hidden"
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
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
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
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;

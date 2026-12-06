import { Link } from 'react-router-dom';
import logoAnimation from '../../assets/logo_animation.gif';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../i18n';

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fizabaneen', address: 'linkedin.com/in/fizabaneen' },
  { label: 'GitHub', href: 'https://github.com/fizabaneen', address: 'github.com/fizabaneen' },
  { label: 'X', href: 'https://x.com/fizabaneen', address: 'x.com/fizabaneen' },
  { label: 'Portfolio', href: 'https://www.fizabaneen.com', address: 'www.fizabaneen.com' },
];

// Shared footer with Sahulat coverage, event attribution, and author links.
function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full max-w-full border-t border-slate-200 bg-mint">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_1fr] lg:gap-12">
          <div className="min-w-0">
            <Link
              to="/"
              className="inline-flex min-h-[56px] items-center gap-2 rounded-lg text-xl font-bold text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue sm:text-2xl"
            >
              <img src={logoAnimation} alt="" className="h-16 w-16 shrink-0 object-contain" />
              <span>{t('brand')}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-body">{t('footer.tagline')}</p>
            <p className="mt-3 flex max-w-sm items-start gap-2 text-sm leading-6 text-body">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-sahulat-green" aria-hidden="true" />
              <span>{t('footer.coverage')}</span>
            </p>
          </div>

          <section aria-labelledby="footer-event-title" className="min-w-0">
            <h2 id="footer-event-title" className="text-sm font-bold uppercase text-ink">
              {t('footer.eventHeading')}
            </h2>
            <p className="mt-3 text-base font-semibold text-ink">Hackathon 2026</p>
            <p className="mt-1 text-sm leading-6 text-body">Saylani Ibn-e-Adam</p>
          </section>

          <section aria-labelledby="footer-author-title" className="min-w-0">
            <h2 id="footer-author-title" className="text-sm font-bold uppercase text-ink">
              {t('footer.createdBy')}
            </h2>
            <p className="mt-3 text-base font-semibold text-ink">Software Engineer</p>
            <p className="mt-1 text-sm text-body">Fiza Baneen Khan</p>
            <nav aria-label={t('footer.socialLinksLabel')} className="mt-4 grid gap-1.5">
              {SOCIAL_LINKS.map(({ label, href, address }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${label} - Fiza Baneen Khan`}
                  className="inline-flex min-h-10 w-fit max-w-full items-center gap-2 rounded-md px-2 text-sm text-body transition-colors hover:bg-white hover:text-sahulat-green focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue"
                >
                  <span className="font-semibold text-ink">{label}</span>
                  <span className="break-all">{address}</span>
                </a>
              ))}
            </nav>
          </section>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-200 pt-5 text-xs text-body sm:flex-row sm:items-center sm:justify-between">
          <p>{t('footer.copyright')}</p>
          <p>{t('footer.eventHeading')}: Hackathon 2026 · Saylani Ibn-e-Adam</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

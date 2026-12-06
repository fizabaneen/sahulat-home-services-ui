import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';

// Site footer with brand name, tagline, and FemHack 2026 copyright
function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="w-full max-w-full border-t border-slate-200 bg-mint">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="min-w-0">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center rounded-lg text-xl font-bold text-sahulat-green focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-green"
          >
            {t('brand')}
          </Link>
          <p className="mt-2 text-base text-body">{t('footer.tagline')}</p>
        </div>

        <p className="text-base font-semibold text-ink">{t('footer.copyright')}</p>
      </div>
    </footer>
  );
}

export default Footer;

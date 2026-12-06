import { useState } from 'react';
import heroVideo from '../../assets/sahulat_hero_vid.mp4';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, GraduationCap, HeartPulse, Receipt, Search, Wrench } from 'lucide-react';
import { useLanguage } from '../i18n';

const CATEGORIES = [
  {
    id: 'home-services',
    titleKey: 'categories.homeServices.title',
    descriptionKey: 'categories.homeServices.description',
    icon: Wrench,
    to: '/providers',
  },
  {
    id: 'health',
    titleKey: 'categories.health.title',
    descriptionKey: 'categories.health.description',
    icon: HeartPulse,
    to: null,
  },
  {
    id: 'bills-topups',
    titleKey: 'categories.billsTopups.title',
    descriptionKey: 'categories.billsTopups.description',
    icon: Receipt,
    to: null,
  },
  {
    id: 'education',
    titleKey: 'categories.education.title',
    descriptionKey: 'categories.education.description',
    icon: GraduationCap,
    to: null,
  },
];

const CATEGORY_VALUES = {
  'home-services': 'Home Services',
  health: 'Health',
  'bills-topups': 'Bills & Top-ups',
  education: 'Education',
};

// Landing page with hero search and four active service categories
function Home() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { t } = useLanguage();

  function handleSearch(event) {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/providers?q=${encodeURIComponent(trimmed)}` : '/providers');
  }

  return (
    <main className="mx-auto max-w-7xl space-y-9 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <section
        aria-labelledby="hero-heading"
        className="grid overflow-hidden rounded-lg border border-sahulat-green/10 bg-mint lg:min-h-[316px] lg:grid-cols-[0.95fr_1.05fr]"
      >
        <div className="flex flex-col justify-center p-6 sm:p-9 lg:px-11 lg:py-8">
          <span className="mb-3 text-[11px] font-bold uppercase text-sahulat-green">
            {t('hero.eyebrow')}
          </span>
          <h1
            id="hero-heading"
            className="max-w-md text-3xl font-bold leading-[1.08] text-ink sm:text-4xl"
          >
            {t('hero.title')}
          </h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-body sm:text-base">{t('hero.subtitle')}</p>

          <form onSubmit={handleSearch} className="mt-5 w-full max-w-lg">
            <label htmlFor="home-search" className="sr-only">{t('hero.searchLabel')}</label>
            <div className="flex min-w-0 items-center gap-2 rounded-lg bg-white p-1.5 shadow-[0_6px_20px_rgba(15,42,74,0.08)]">
              <div className="relative min-w-0 flex-1">
                <Search
                  className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="home-search"
                  type="text"
                  className="min-h-[44px] w-full min-w-0 border-0 bg-transparent px-3 ps-10 text-sm text-body outline-none placeholder:text-slate-400 focus:ring-0"
                  placeholder={t('hero.searchPlaceholder')}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <button type="submit" className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-md bg-sahulat-green px-4 text-sm font-semibold text-white transition-colors hover:bg-[#165C2E] focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue focus-visible:ring-offset-2">
                <span>{t('hero.searchButton')}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </form>
          <p className="mt-3 flex flex-wrap items-center gap-x-1.5 text-xs text-body">
            <Check className="h-3.5 w-3.5 text-fresh-green" aria-hidden="true" />
            {t('hero.trustLine')}
          </p>
        </div>
        <div className="relative min-h-[190px] lg:min-h-[316px]">
          <video
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-mint/55 via-transparent to-transparent" />
        </div>
      </section>

      <section aria-labelledby="categories-heading">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase text-sahulat-green">{t('home.browseEyebrow')}</span>
            <h2 id="categories-heading" className="mt-1 text-2xl font-semibold text-ink">
              {t('home.categoriesTitle')}
            </h2>
          </div>
          <Link to="/providers" className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-sahulat-green hover:text-[#165C2E]">
            <span>{t('home.browseProviders')}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const Icon = category.icon;
            const content = (
              <div className="flex h-full flex-col justify-between gap-4">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="service-category-icon inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sahulat-green/15 bg-white text-sahulat-green">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="text-base font-semibold text-ink">{t(category.titleKey)}</h3>
                  <p className="mt-1.5 text-sm leading-5 text-body">{t(category.descriptionKey)}</p>
                </div>

                <span className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-sahulat-green">
                  <span>{t('home.browseProviders')}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </span>
              </div>
            );

            return (
              <Link
                key={category.id}
                to={`/providers?category=${encodeURIComponent(CATEGORY_VALUES[category.id])}`}
                className="service-category-card card block min-h-[170px] transition-all duration-200 hover:border-sahulat-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue focus-visible:ring-offset-2"
              >
                {content}
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Home;

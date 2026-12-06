import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, GraduationCap, HeartPulse, Receipt, Search, Wrench } from 'lucide-react';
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

// Landing page with hero search and 4 category cards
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
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 md:px-8">
      {/* Hero section */}
      <section
        aria-labelledby="hero-heading"
        className="rounded-xl border border-sahulat-green/15 bg-mint p-6 sm:p-8 md:p-12"
      >
        <div className="max-w-3xl">
          <h1
            id="hero-heading"
            className="text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl"
          >
            {t('hero.title')}
          </h1>
          <p className="mt-4 text-base text-body sm:text-lg">{t('hero.subtitle')}</p>

          <form onSubmit={handleSearch} className="mt-8 w-full max-w-2xl">
            <label htmlFor="home-search" className="mb-2 block text-base font-semibold text-ink">
              {t('hero.searchLabel')}
            </label>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="home-search"
                  type="text"
                  className="input ps-12"
                  placeholder={t('hero.searchPlaceholder')}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-primary w-full sm:w-auto">
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>{t('hero.searchButton')}</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 4 Category cards */}
      <section aria-labelledby="categories-heading">
        <div className="mb-6">
          <h2 id="categories-heading" className="text-2xl font-semibold text-ink">
            {t('home.categoriesTitle')}
          </h2>
          <p className="mt-2 text-base text-body">{t('home.categoriesSubtitle')}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const Icon = category.icon;
            const content = (
              <div className="flex h-full flex-col justify-between gap-4">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="inline-flex rounded-lg border border-sahulat-green/20 bg-white p-2 text-sahulat-green">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    {!category.to && (
                      <span className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-xs font-semibold text-body">
                        {t('home.comingSoon')}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{t(category.titleKey)}</h3>
                  <p className="mt-2 text-base text-body">{t(category.descriptionKey)}</p>
                </div>

                {category.to && (
                  <span className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-sahulat-green">
                    <span>{t('home.browseProviders')}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </span>
                )}
              </div>
            );

            return category.to ? (
              <Link
                key={category.id}
                to={category.to}
                className="card block transition-colors hover:border-sahulat-green focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-green focus-visible:ring-offset-2"
              >
                {content}
              </Link>
            ) : (
              <article key={category.id} className="card opacity-90">
                {content}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

export default Home;

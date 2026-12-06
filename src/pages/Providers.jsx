import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, SearchX } from 'lucide-react';
import providerData from '../../Sahulat_Data_Pack/clean/providers.json';
import ProviderCard from '../components/ProviderCard';
import { useLanguage } from '../i18n';
import { getProviderAreas, getProviderCategory, getProviderService, isProviderVerified, normalizeProviders } from '../utils/helpers';

const providersData = normalizeProviders(providerData);
const CATEGORIES = ['Home Services', 'Health', 'Bills & Top-ups', 'Education'];
const KARACHI_AREAS = ['Clifton', 'DHA', 'Gulshan-e-Iqbal', 'Gulistan-e-Johar', 'North Nazimabad', 'Nazimabad', 'PECHS', 'FB Area', 'Saddar', 'Korangi', 'Malir', 'Lyari'];

// Provider directory loaded from src/data/providers.json with URL search & dropdown filters
function Providers() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [selectedArea, setSelectedArea] = useState(searchParams.get('area') || 'All');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('top-rated');

  // Combine areas present in the provider data with the standard Karachi districts.
  const areaOptions = useMemo(
    () => Array.from(new Set([...KARACHI_AREAS, ...providersData.flatMap(getProviderAreas)])).sort(),
    []
  );

  function handleSearchChange(value) {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set('q', value);
    else next.delete('q');
    setSearchParams(next, { replace: true });
  }

  function handleClearFilters() {
    setSelectedCategory('All');
    setSelectedArea('All');
    setVerifiedOnly(false);
    setSearchParams({}, { replace: true });
  }

  const filteredProviders = useMemo(() => {
    const query = urlQuery.trim().toLowerCase();
    return providersData.filter((provider) => {
      const service = getProviderService(provider);
      const category = getProviderCategory(provider);
      const areas = getProviderAreas(provider);
      const matchesQuery =
        query === '' ||
        (provider.name || '').toLowerCase().includes(query) ||
        service.toLowerCase().includes(query) ||
        areas.some((area) => area.toLowerCase().includes(query));
      const matchesCategory = selectedCategory === 'All' || category === selectedCategory;
      const matchesArea = selectedArea === 'All' || areas.includes(selectedArea);
      const matchesVerified = !verifiedOnly || isProviderVerified(provider);
      return matchesQuery && matchesCategory && matchesArea && matchesVerified;
    }).sort((left, right) => {
      if (sortBy === 'price-low') return Number(left.rate ?? left.price ?? Infinity) - Number(right.rate ?? right.price ?? Infinity);
      if (sortBy === 'price-high') return Number(right.rate ?? right.price ?? 0) - Number(left.rate ?? left.price ?? 0);
      return Number(right.rating ?? 0) - Number(left.rating ?? 0);
    });
  }, [urlQuery, selectedCategory, selectedArea, verifiedOnly, sortBy]);

  const count = filteredProviders.length;
  const hasFilters =
    urlQuery.trim() !== '' || selectedCategory !== 'All' || selectedArea !== 'All' || verifiedOnly;

  return (
    <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
      <header>
        <h1 className="text-2xl font-bold text-ink sm:text-[28px]">{t('providers.title')}</h1>
        <p className="mt-1 text-sm text-body">{t('providers.subtitle')}</p>
      </header>

      <section
        aria-label="Filter providers"
        className="grid grid-cols-1 gap-3 rounded-lg border border-sahulat-green/10 bg-mint p-4 md:grid-cols-2 md:items-end lg:grid-cols-[1.15fr_0.9fr_0.9fr_auto] lg:gap-3"
      >
        <div className="min-w-0">
          <label htmlFor="filter-search" className="mb-1.5 block text-xs font-semibold text-ink">
            {t('providers.searchLabel')}
          </label>
          <input
            id="filter-search"
            type="search"
            className="input min-h-[40px] rounded-md border-slate-200 bg-white px-3 py-2 text-sm"
            placeholder={t('providers.searchPlaceholder')}
            value={urlQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>

        <div className="min-w-0">
          <label htmlFor="filter-category" className="mb-1.5 block text-xs font-semibold text-ink">
            {t('providers.categoryLabel')}
          </label>
          <select
            id="filter-category"
            className="input min-h-[40px] rounded-md border-slate-200 bg-white px-3 py-2 text-sm"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="All">{t('providers.allOption')}</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>{t(`categoryNames.${category}`)}</option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label htmlFor="filter-area" className="mb-1.5 block text-xs font-semibold text-ink">
            {t('providers.areaLabel')}
          </label>
          <select
            id="filter-area"
            className="input min-h-[40px] rounded-md border-slate-200 bg-white px-3 py-2 text-sm"
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
          >
            <option value="All">{t('providers.allOption')}</option>
            {areaOptions.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <button
            type="button"
            onClick={handleClearFilters}
            disabled={!hasFilters}
            className="btn-secondary min-h-[40px] w-full rounded-md border border-sahulat-blue px-3 py-2 text-sm"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('providers.clearFilters')}</span>
          </button>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-1.5" aria-live="polite">
          <span className="text-sm font-bold text-ink">{count}</span>
          <span className="text-sm text-body">{t('providers.resultsLabel')}</span>
          <label htmlFor="verified-only" className="ms-3 inline-flex min-h-9 items-center gap-2 text-xs font-medium text-body">
            <input id="verified-only" type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} className="h-4 w-4 accent-sahulat-green" />
            {t('providers.verifiedOnly')}
          </label>
        </div>
        <div className="flex items-center gap-2 text-xs text-body">
          <span className="inline-flex items-center gap-1.5 font-semibold text-ink"><span className="h-2 w-2 rounded-full bg-fresh-green" aria-hidden="true" />{t('header.cityLabel')}</span>
          <label htmlFor="provider-sort">{t('providers.sortLabel')}</label>
          <select id="provider-sort" className="min-h-9 rounded-md border border-slate-200 bg-white px-2 text-xs text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="top-rated">{t('providers.sortTopRated')}</option>
            <option value="price-low">{t('providers.sortPriceLow')}</option>
            <option value="price-high">{t('providers.sortPriceHigh')}</option>
          </select>
        </div>
      </div>

      {count > 0 ? (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filteredProviders.map((provider) => (
            <ProviderCard key={provider.id} provider={provider} />
          ))}
        </div>
      ) : (
        <div className="card mx-auto max-w-xl text-center">
          <div className="mx-auto mb-4 inline-flex rounded-lg border border-sahulat-green/20 bg-white p-4 text-sahulat-blue">
            <SearchX className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-semibold text-ink">{t('providers.emptyTitle')}</h2>
          <p className="mt-2 text-base text-body">
            {providersData.length === 0
              ? t('providers.emptyNoData')
              : t('providers.emptyFiltered')}
          </p>
          {hasFilters && (
            <div className="mt-6">
              <button type="button" onClick={handleClearFilters} className="btn-secondary">
                {t('providers.clearFilters')}
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  );
}

export default Providers;

import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RotateCcw, SearchX } from 'lucide-react';
import providersData from '../data/providers.json';
import ProviderCard from '../components/ProviderCard';
import { useLanguage } from '../i18n';
import { getProviderAreas, getProviderService } from '../utils/helpers';

// Provider directory loaded from src/data/providers.json with URL search & dropdown filters
function Providers() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') || '';
  const [selectedService, setSelectedService] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');

  // Build unique sorted service and area dropdown options from the JSON data
  const serviceOptions = useMemo(
    () => Array.from(new Set(providersData.map(getProviderService).filter(Boolean))).sort(),
    []
  );
  const areaOptions = useMemo(
    () => Array.from(new Set(providersData.flatMap(getProviderAreas))).sort(),
    []
  );

  function handleSearchChange(value) {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set('q', value);
    else next.delete('q');
    setSearchParams(next, { replace: true });
  }

  function handleClearFilters() {
    setSelectedService('All');
    setSelectedArea('All');
    setSearchParams({}, { replace: true });
  }

  const filteredProviders = useMemo(() => {
    const query = urlQuery.trim().toLowerCase();
    return providersData.filter((provider) => {
      const service = getProviderService(provider);
      const areas = getProviderAreas(provider);
      const matchesQuery =
        query === '' ||
        (provider.name || '').toLowerCase().includes(query) ||
        service.toLowerCase().includes(query) ||
        areas.some((area) => area.toLowerCase().includes(query));
      const matchesService = selectedService === 'All' || service === selectedService;
      const matchesArea = selectedArea === 'All' || areas.includes(selectedArea);
      return matchesQuery && matchesService && matchesArea;
    });
  }, [urlQuery, selectedService, selectedArea]);

  const count = filteredProviders.length;
  const hasFilters =
    urlQuery.trim() !== '' || selectedService !== 'All' || selectedArea !== 'All';

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 md:px-8">
      <header>
        <h1 className="text-3xl font-bold text-ink">{t('providers.title')}</h1>
        <p className="mt-2 text-base text-body">{t('providers.subtitle')}</p>
      </header>

      {/* Filters bar */}
      <section
        aria-label="Filter providers"
        className="card grid grid-cols-1 gap-4 md:grid-cols-2 md:items-end lg:grid-cols-4"
      >
        <div className="min-w-0">
          <label htmlFor="filter-search" className="mb-2 block text-base font-semibold text-ink">
            {t('providers.searchLabel')}
          </label>
          <input
            id="filter-search"
            type="text"
            className="input"
            placeholder={t('providers.searchPlaceholder')}
            value={urlQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
        </div>

        <div className="min-w-0">
          <label htmlFor="filter-service" className="mb-2 block text-base font-semibold text-ink">
            {t('providers.serviceLabel')}
          </label>
          <select
            id="filter-service"
            className="input"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
          >
            <option value="All">{t('providers.allOption')}</option>
            {serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label htmlFor="filter-area" className="mb-2 block text-base font-semibold text-ink">
            {t('providers.areaLabel')}
          </label>
          <select
            id="filter-area"
            className="input"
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
            className="btn-secondary w-full"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t('providers.clearFilters')}</span>
          </button>
        </div>
      </section>

      <p className="text-base font-semibold text-ink" aria-live="polite">
        {count === 1 ? t('providers.foundOne', { count }) : t('providers.foundMany', { count })}
      </p>

      {count > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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

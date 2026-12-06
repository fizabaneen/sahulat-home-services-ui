import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Briefcase, CalendarCheck, CheckCircle2, MapPin, Star } from 'lucide-react';
import providerData from '../../Sahulat_Data_Pack/clean/providers.json';
import { useLanguage } from '../i18n';
import {
  formatExperienceYears,
  getProviderAreas,
  getProviderPriceLabel,
  getProviderService,
  isProviderVerified,
  normalizeProviders,
} from '../utils/helpers';

const providersData = normalizeProviders(providerData);

// Single provider detail page (/providers/:id)
function ProviderProfile() {
  const { id } = useParams();
  const { t } = useLanguage();
  const provider = providersData.find((item) => String(item.id) === String(id));

  if (!provider) {
    return (
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 md:px-8">
        <Link
          to="/providers"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 py-2 text-base font-semibold text-sahulat-green hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t('profile.backToProviders')}</span>
        </Link>

        <section className="card max-w-xl space-y-4">
          <h1 className="text-2xl font-bold text-ink">{t('profile.notFoundTitle')}</h1>
          <p className="text-base text-body">{t('profile.notFoundText', { id })}</p>
          <Link to="/providers" className="btn-primary">
            {t('profile.backToProviders')}
          </Link>
        </section>
      </main>
    );
  }

  const service = getProviderService(provider);
  const areas = getProviderAreas(provider);
  const verified = isProviderVerified(provider);
  const priceLabel = getProviderPriceLabel(provider);
  const experienceLabel = formatExperienceYears(provider.experienceYears ?? provider.experience);
  const description = provider.bio || provider.description;
  const rating = Number(provider.rating);
  const ratingText = Number.isFinite(rating) ? rating.toFixed(1) : 'N/A';

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 md:px-8">
      <div>
        <Link
          to="/providers"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 py-2 text-base font-semibold text-sahulat-green hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t('profile.backToProviders')}</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <section aria-labelledby="provider-name" className="min-w-0 space-y-6 lg:col-span-2">
          <div className="card space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-base font-semibold text-sahulat-blue">{service}</p>
                <h1 id="provider-name" className="mt-2 break-words text-3xl font-bold text-ink">
                  {provider.name}
                </h1>
              </div>

              {verified && (
                <span className="badge-verified">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t('providers.verified')}</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-6 border-y border-sahulat-green/15 py-4">
              <div
                className="inline-flex items-center gap-2 text-base font-semibold text-ink"
                aria-label={`Rated ${ratingText} out of 5 stars`}
              >
                <Star className="h-4 w-4 fill-amber-400 text-amber-500" aria-hidden="true" />
                <span>{ratingText}</span>
              </div>

              <div className="inline-flex items-center gap-2 text-base font-semibold text-ink">
                <Briefcase className="h-4 w-4 shrink-0 text-sahulat-green" aria-hidden="true" />
                <span>{t('profile.experienceSuffix', { experience: experienceLabel })}</span>
              </div>
            </div>

            {description && (
              <div>
                <h2 className="text-lg font-semibold text-ink">{t('profile.about')}</h2>
                <p className="mt-2 text-base text-body">{description}</p>
              </div>
            )}

            <div>
              <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
                <MapPin className="h-4 w-4 shrink-0 text-sahulat-green" aria-hidden="true" />
                <span>{t('profile.areasServed')}</span>
              </h2>
              {areas.length > 0 ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {areas.map((area) => (
                    <li
                      key={area}
                      className="rounded-lg border border-sahulat-green/20 bg-white px-4 py-2 text-base font-semibold text-ink"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-base text-body">{t('profile.noAreas')}</p>
              )}
            </div>
          </div>
        </section>

        <aside
          aria-label="Booking summary"
          className="min-w-0 lg:col-span-1 lg:sticky lg:top-8 lg:self-start"
        >
          <div className="card space-y-6">
            <div>
              <p className="text-base font-semibold text-body">{t('profile.estimatedPriceRange')}</p>
              <p className="mt-2 text-2xl font-bold text-ink">{priceLabel}</p>
            </div>

            <div className="space-y-2 border-t border-sahulat-green/15 pt-4 text-base text-body">
              <div className="flex items-center justify-between gap-4">
                <span>{t('profile.service')}</span>
                <span className="font-semibold text-ink">{service || 'N/A'}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>{t('profile.experience')}</span>
                <span className="font-semibold text-ink">{experienceLabel}</span>
              </div>
            </div>

            <Link to={`/book/${provider.id}`} className="btn-primary w-full py-4 text-base">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>{t('profile.bookNow')}</span>
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default ProviderProfile;

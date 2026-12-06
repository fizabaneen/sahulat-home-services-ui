import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import providerData from '../../Sahulat_Data_Pack/clean/providers.json';
import BookingForm from '../components/BookingForm';
import { useLanguage } from '../i18n';
import { getProviderPriceLabel, getProviderService, isProviderVerified, normalizeProviders } from '../utils/helpers';

const providersData = normalizeProviders(providerData);

// Booking page for a selected provider (/book/:id)
function Book() {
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
          <p className="text-base text-body">{t('book.notFoundText', { id })}</p>
          <Link to="/providers" className="btn-primary">
            {t('book.browseProviders')}
          </Link>
        </section>
      </main>
    );
  }

  const service = getProviderService(provider);
  const priceLabel = getProviderPriceLabel(provider);
  const verified = isProviderVerified(provider);

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 md:px-8">
      <div>
        <Link
          to={`/providers/${provider.id}`}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 py-2 text-base font-semibold text-sahulat-green hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t('book.backToProfile')}</span>
        </Link>
      </div>

      <header>
        <h1 className="break-words text-3xl font-bold text-ink">
          {t('book.title', { name: provider.name })}
        </h1>
        <p className="mt-2 text-base text-body">{t('book.subtitle')}</p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <BookingForm provider={provider} />
        </div>

        <aside aria-label="Selected provider summary" className="min-w-0 lg:col-span-1">
          <div className="card space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-base font-semibold text-sahulat-blue">{service}</p>
                <h2 className="mt-2 break-words text-xl font-semibold text-ink">{provider.name}</h2>
              </div>
              {verified && (
                <span className="badge-verified">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t('providers.verified')}</span>
                </span>
              )}
            </div>

            <div className="border-t border-sahulat-green/15 pt-4">
              <p className="text-base text-body">{t('book.estimatedPrice')}</p>
              <p className="mt-2 text-lg font-bold text-ink">{priceLabel}</p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default Book;

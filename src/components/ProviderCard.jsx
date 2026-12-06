import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, Star } from 'lucide-react';
import { useLanguage } from '../i18n';
import { getProviderAreas, getProviderService, isProviderVerified } from '../utils/helpers';

// Provider summary card shown in the /providers grid
function ProviderCard({ provider }) {
  const { t } = useLanguage();
  const service = getProviderService(provider);
  const areas = getProviderAreas(provider);
  const verified = isProviderVerified(provider);
  const rating = Number(provider.rating);
  const ratingText = Number.isFinite(rating) ? rating.toFixed(1) : 'N/A';

  return (
    <article className="card flex h-full flex-col justify-between gap-6">
      <div className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-ink">{provider.name}</h2>
            <p className="mt-2 text-base font-semibold text-sahulat-blue">{service}</p>
          </div>

          {verified && (
            <span className="badge-verified">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t('providers.verified')}</span>
            </span>
          )}
        </div>

        <div className="flex min-w-0 items-start gap-2 text-base text-body">
          <MapPin className="mt-1 h-4 w-4 shrink-0 text-sahulat-green" aria-hidden="true" />
          <span className="min-w-0 break-words">
            {areas.length > 0 ? areas.join(', ') : t('providers.areaNotListed')}
          </span>
        </div>

        <div
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink"
          aria-label={`Rated ${ratingText} out of 5 stars`}
        >
          <Star className="h-4 w-4 fill-amber-400 text-amber-500" aria-hidden="true" />
          <span>{ratingText}</span>
        </div>
      </div>

      <Link to={`/providers/${provider.id}`} className="btn-primary w-full">
        {t('providers.viewProfile')}
      </Link>
    </article>
  );
}

export default ProviderCard;

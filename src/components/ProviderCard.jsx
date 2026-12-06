import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, Star } from 'lucide-react';
import { useLanguage } from '../i18n';
import { getProviderAreas, getProviderCategory, getProviderPriceLabel, getProviderService, isProviderVerified } from '../utils/helpers';

// Provider summary card shown in the /providers grid
function ProviderCard({ provider }) {
  const { t } = useLanguage();
  const service = getProviderService(provider);
  const category = getProviderCategory(provider);
  const areas = getProviderAreas(provider);
  const verified = isProviderVerified(provider);
  const price = getProviderPriceLabel(provider);
  const rating = Number(provider.rating);
  const ratingText = Number.isFinite(rating) ? rating.toFixed(1) : 'N/A';
  const initials = String(provider.name || '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
  const visibleAreas = areas.slice(0, 2);

  return (
    <article className="provider-card flex min-w-0 flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-all duration-200">
      <div className="flex min-w-0 flex-1 items-start gap-3 p-3 sm:p-3.5">
        <span className="provider-avatar inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCEFE1] text-xs font-bold text-sahulat-green" aria-hidden="true">
          {initials}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-start justify-between gap-2">
            <div className="min-w-0">
              <h2 className="truncate text-sm font-bold text-ink">{provider.name}</h2>
              <p className="mt-0.5 truncate text-xs text-body">{service}{category ? ` · ${t(`categoryNames.${category}`)}` : ''}</p>
            </div>
            {verified && (
              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-sahulat-green">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t('providers.verified')}
              </span>
            )}
          </div>

          <div className="mt-2.5 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-body">
            <span className="inline-flex items-center gap-1 font-semibold text-ink" aria-label={`Rated ${ratingText} out of 5 stars`}>
              <Star className="h-3 w-3 fill-amber-400 text-amber-500" aria-hidden="true" />
              {ratingText}
            </span>
            {areas.length > 0 && (
              <span className="inline-flex min-w-0 items-center gap-1">
                <MapPin className="h-3 w-3 shrink-0 text-sahulat-green" aria-hidden="true" />
                <span className="truncate">{visibleAreas.join(', ')}{areas.length > visibleAreas.length ? ` +${areas.length - visibleAreas.length}` : ''}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-slate-100 px-3 py-2.5 sm:px-3.5">
        <div className="min-w-0">
          <p className="text-[10px] text-slate-500">{t('providers.priceRange')}</p>
          <p className="truncate text-xs font-bold text-ink">{price}</p>
        </div>
        <Link to={`/providers/${provider.id}`} className="inline-flex min-h-9 shrink-0 items-center gap-1 text-xs font-bold text-sahulat-blue hover:text-sahulat-green focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue">
          {t('providers.viewProfile')}
          <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default ProviderCard;

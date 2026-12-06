import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Check, CheckCheck, Clock, MapPin, SearchX, X } from 'lucide-react';
import StatusChip from '../components/StatusChip';
import { useLanguage } from '../i18n';
import { formatPKR, readBookings, subscribeBookings, updateBookingStatus } from '../utils/helpers';

const STATUS_TABS = ['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'];

// My Bookings page reading from localStorage with status tabs and cancel confirmation
function MyBookings() {
  const { t } = useLanguage();
  const [bookings, setBookings] = useState(readBookings);
  const [activeTab, setActiveTab] = useState('All');
  const [bookingToCancel, setBookingToCancel] = useState(null);

  // Stay synced across components and browser tabs without page refresh
  useEffect(() => {
    return subscribeBookings(() => setBookings(readBookings()));
  }, []);

  // Close confirmation dialog on Escape key
  useEffect(() => {
    if (!bookingToCancel) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') setBookingToCancel(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingToCancel]);

  const filteredBookings = useMemo(() => {
    if (activeTab === 'All') return bookings;
    return bookings.filter((b) => b.status === activeTab);
  }, [bookings, activeTab]);

  function handleConfirmCancel() {
    if (!bookingToCancel) return;
    updateBookingStatus(bookingToCancel.id, 'Cancelled');
    setBookingToCancel(null);
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 md:px-8">
      <header className="border-b border-slate-200 pb-5">
        <h1 className="text-3xl font-bold text-ink">{t('bookings.title')}</h1>
        <p className="mt-2 text-base text-body">{t('bookings.subtitle')}</p>
      </header>

      {/* Status filter tabs */}
      <div role="group" aria-label="Filter bookings by status" className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {STATUS_TABS.map((tab) => {
          const isActive = activeTab === tab;
          const count =
            tab === 'All' ? bookings.length : bookings.filter((b) => b.status === tab).length;

          return (
            <button
              key={tab}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveTab(tab)}
              className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue sm:w-auto sm:px-4 ${
                isActive
                  ? 'border-sahulat-green bg-sahulat-green text-white'
                  : 'border-slate-300 bg-white text-ink hover:bg-mint'
              }`}
            >
              {t(`status.${tab}`)} ({count})
            </button>
          );
        })}
      </div>

      {/* Empty states or booking list */}
      {bookings.length === 0 ? (
        <div className="card mx-auto max-w-xl text-center">
          <div className="mx-auto mb-4 inline-flex rounded-lg border border-sahulat-green/20 bg-white p-4 text-sahulat-blue">
            <SearchX className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-semibold text-ink">{t('bookings.emptyTitle')}</h2>
          <p className="mt-2 text-base text-body">{t('bookings.emptyDescription')}</p>
          <div className="mt-6">
            <Link to="/providers" className="btn-primary">
              {t('home.browseProviders')}
            </Link>
          </div>
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="card mx-auto max-w-xl text-center">
          <div className="mx-auto mb-4 inline-flex rounded-lg border border-sahulat-green/20 bg-white p-4 text-sahulat-blue">
            <SearchX className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-semibold text-ink">
            {t('bookings.emptyTabTitle', { status: t(`status.${activeTab}`) })}
          </h2>
          <p className="mt-2 text-base text-body">{t('bookings.emptyTabDescription')}</p>
          <div className="mt-6">
            <button type="button" onClick={() => setActiveTab('All')} className="btn-secondary">
              {t('bookings.showAll')}
            </button>
          </div>
        </div>
      ) : (
        <section aria-label="Booking list" className="space-y-4">
          {filteredBookings.map((booking) => (
            <article key={booking.id} className="card space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold uppercase tracking-wide text-body">
                    {t('bookings.bookingNumber', { id: booking.id })}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-ink">{booking.providerName}</h2>
                  <p className="mt-2 text-base font-semibold text-sahulat-blue">{booking.service}</p>
                </div>

                <StatusChip status={booking.status} />
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-sahulat-green/15 pt-4 text-base text-body sm:grid-cols-3">
                <div className="flex min-w-0 items-center gap-2">
                  <Calendar className="h-4 w-4 shrink-0 text-sahulat-green" aria-hidden="true" />
                  <span className="min-w-0 break-words">{booking.date}</span>
                </div>
                <div className="flex min-w-0 items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-sahulat-green" aria-hidden="true" />
                  <span className="min-w-0 break-words">{booking.slot}</span>
                </div>
                <div className="flex min-w-0 items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-sahulat-green" aria-hidden="true" />
                  <span className="min-w-0 break-words">{booking.area}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-sahulat-green/15 pt-4 text-sm text-body sm:grid-cols-2">
                <p className="min-w-0 break-words">
                  <span className="font-semibold text-ink">{t('bookings.customerDetails')}: </span>
                  {booking.customer?.name || '—'}{booking.customer?.phone ? ` · ${booking.customer.phone}` : ''}
                </p>
                <p className="min-w-0 break-words">
                  <span className="font-semibold text-ink">{t('bookings.estimatedPrice')}: </span>
                  {booking.estimatedPrice != null ? formatPKR(booking.estimatedPrice) : 'Price on request'}
                </p>
              </div>

              {booking.notes && (
                <p className="break-words rounded-lg border border-sahulat-green/15 bg-white p-4 text-base text-body">
                  <span className="font-semibold text-ink">{t('bookings.notesLabel')} </span>
                  {booking.notes}
                </p>
              )}

              {['Pending', 'Confirmed'].includes(booking.status) && (
                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
                  {booking.status === 'Pending' ? (
                    <button
                      type="button"
                      onClick={() => updateBookingStatus(booking.id, 'Confirmed')}
                      className="btn-primary"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                      {t('bookings.confirmBookingAction')}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => updateBookingStatus(booking.id, 'Completed')}
                      className="btn-primary"
                    >
                      <CheckCheck className="h-4 w-4" aria-hidden="true" />
                      {t('bookings.completeBookingAction')}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setBookingToCancel(booking)}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue focus-visible:ring-offset-2"
                  >
                    {t('bookings.cancelBooking')}
                  </button>
                </div>
              )}
            </article>
          ))}
        </section>
      )}

      {/* Confirmation dialog before cancelling */}
      {bookingToCancel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4"
          onClick={() => setBookingToCancel(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-modal-title"
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="cancel-modal-title" className="text-xl font-bold text-ink">
                {t('bookings.modalTitle')}
              </h2>
              <button
                type="button"
                onClick={() => setBookingToCancel(null)}
                aria-label={t('bookings.closeDialog')}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-body hover:bg-mint focus:outline-none focus-visible:ring-2 focus-visible:ring-sahulat-blue"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-base text-body">
              {t('bookings.modalQuestion', {
                service: bookingToCancel.service,
                provider: bookingToCancel.providerName,
              })}
            </p>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setBookingToCancel(null)}
                className="btn-secondary"
              >
                {t('bookings.keepBooking')}
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-red-700 px-4 py-2 text-base font-semibold text-white transition-colors hover:bg-red-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
              >
                {t('bookings.confirmCancel')}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default MyBookings;

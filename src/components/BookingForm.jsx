import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n';
import {
  addBooking,
  getProviderAreas,
  getProviderService,
  getTodayDateString,
  validateArea,
  validateDate,
  validateName,
  validateNotes,
  validatePhone,
  validateSlot,
} from '../utils/helpers';

const TIME_SLOTS = ['09:00 AM', '11:00 AM', '01:00 PM', '03:00 PM', '05:00 PM', '07:00 PM'];
const INITIAL_VALUES = { name: '', phone: '', area: '', date: '', slot: '', notes: '' };

// Validated booking form that saves requests to localStorage
function BookingForm({ provider }) {
  const { t } = useLanguage();
  const areas = getProviderAreas(provider);
  const service = getProviderService(provider);
  const today = getTodayDateString();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const fieldRefs = {
    name: useRef(null),
    phone: useRef(null),
    area: useRef(null),
    date: useRef(null),
    slot: useRef(null),
    notes: useRef(null),
  };

  function validateField(name, val) {
    if (name === 'name') return validateName(val);
    if (name === 'phone') return validatePhone(val);
    if (name === 'area') return validateArea(val, areas);
    if (name === 'date') return validateDate(val);
    if (name === 'slot') return validateSlot(val);
    if (name === 'notes') return validateNotes(val);
    return '';
  }

  function handleChange(name, val) {
    setValues((prev) => ({ ...prev, [name]: val }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, val) }));
    }
  }

  function handleBlur(name) {
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values[name]) }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;

    const order = ['name', 'phone', 'area', 'date', 'slot', 'notes'];
    const nextErrors = {};
    for (const field of order) {
      const msgKey = validateField(field, values[field]);
      if (msgKey) nextErrors[field] = msgKey;
    }
    setErrors(nextErrors);

    const firstInvalid = order.find((field) => nextErrors[field]);
    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus();
      return;
    }

    setIsSubmitting(true);
    const created = addBooking({
      providerId: provider.id,
      providerName: provider.name,
      service,
      estimatedPrice: provider.rate ?? provider.price ?? provider.minPrice ?? null,
      customer: { name: values.name.trim(), phone: values.phone.trim() },
      area: values.area,
      date: values.date,
      slot: values.slot,
      notes: values.notes.trim(),
    });
    setConfirmedBooking(created);
    setIsSubmitting(false);
  }

  if (confirmedBooking) {
    return (
      <section aria-live="polite" className="card space-y-6 border-fresh-green/40 bg-mint">
        <div className="flex items-start gap-4">
          <div className="rounded-lg bg-fresh-green/15 p-2 text-sahulat-green">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-sahulat-green">{t('book.successTitle')}</h2>
            <p className="mt-2 text-base text-body">
              {t('book.successMessage', { name: provider.name })}
            </p>
            <p className="mt-2 text-base font-semibold text-ink">
              {t('book.bookingId')} <span className="text-sahulat-green">{confirmedBooking.id}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Link to="/my-bookings" className="btn-primary">
            {t('book.viewMyBookings')}
          </Link>
          <button
            type="button"
            onClick={() => {
              setValues(INITIAL_VALUES);
              setErrors({});
              setConfirmedBooking(null);
            }}
            className="btn-secondary"
          >
            {t('book.bookAnother')}
          </button>
        </div>
      </section>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor="booking-name" className="mb-2 block text-base font-semibold text-ink">
            {t('book.fullName')}
          </label>
          <input
            ref={fieldRefs.name}
            id="booking-name"
            type="text"
            className="input"
            placeholder={t('book.namePlaceholder')}
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            onBlur={() => handleBlur('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'booking-name-error' : undefined}
          />
          {errors.name && (
            <p id="booking-name-error" role="alert" className="mt-2 text-sm font-semibold text-red-700">
              {t(errors.name)}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="booking-phone" className="mb-2 block text-base font-semibold text-ink">
            {t('book.mobileNumber')}
          </label>
          <input
            ref={fieldRefs.phone}
            id="booking-phone"
            type="tel"
            dir="ltr"
            className="input"
            placeholder={t('book.phonePlaceholder')}
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            onBlur={() => handleBlur('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
          />
          {errors.phone && (
            <p id="booking-phone-error" role="alert" className="mt-2 text-sm font-semibold text-red-700">
              {t(errors.phone)}
            </p>
          )}
        </div>
      </div>

      <div className="min-w-0">
        <label htmlFor="booking-area" className="mb-2 block text-base font-semibold text-ink">
          {t('book.area')}
        </label>
        <select
          ref={fieldRefs.area}
          id="booking-area"
          className="input"
          value={values.area}
          onChange={(e) => handleChange('area', e.target.value)}
          onBlur={() => handleBlur('area')}
          aria-invalid={Boolean(errors.area)}
          aria-describedby={errors.area ? 'booking-area-error' : undefined}
        >
          <option value="">{t('book.selectArea', { name: provider.name })}</option>
          {areas.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
        {errors.area && (
          <p id="booking-area-error" role="alert" className="mt-2 text-sm font-semibold text-red-700">
            {t(errors.area)}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="min-w-0">
          <label htmlFor="booking-date" className="mb-2 block text-base font-semibold text-ink">
            {t('book.preferredDate')}
          </label>
          <input
            ref={fieldRefs.date}
            id="booking-date"
            type="date"
            min={today}
            className="input"
            value={values.date}
            onChange={(e) => handleChange('date', e.target.value)}
            onBlur={() => handleBlur('date')}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? 'booking-date-error' : undefined}
          />
          {errors.date && (
            <p id="booking-date-error" role="alert" className="mt-2 text-sm font-semibold text-red-700">
              {t(errors.date)}
            </p>
          )}
        </div>

        <div className="min-w-0">
          <label htmlFor="booking-slot" className="mb-2 block text-base font-semibold text-ink">
            {t('book.timeSlot')}
          </label>
          <select
            ref={fieldRefs.slot}
            id="booking-slot"
            className="input"
            value={values.slot}
            onChange={(e) => handleChange('slot', e.target.value)}
            onBlur={() => handleBlur('slot')}
            aria-invalid={Boolean(errors.slot)}
            aria-describedby={errors.slot ? 'booking-slot-error' : undefined}
          >
            <option value="">{t('book.selectSlot')}</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.slot && (
            <p id="booking-slot-error" role="alert" className="mt-2 text-sm font-semibold text-red-700">
              {t(errors.slot)}
            </p>
          )}
        </div>
      </div>

      <div className="min-w-0">
        <div className="mb-2 flex items-center justify-between gap-2">
          <label htmlFor="booking-notes" className="block text-base font-semibold text-ink">
            {t('book.notesOptional')}
          </label>
          <span
            id="booking-notes-counter"
            className={`text-sm font-semibold ${values.notes.length > 300 ? 'text-red-700' : 'text-body'}`}
          >
            {values.notes.length}/300
          </span>
        </div>
        <textarea
          ref={fieldRefs.notes}
          id="booking-notes"
          rows={3}
          className="input"
          placeholder={t('book.notesPlaceholder')}
          value={values.notes}
          onChange={(e) => handleChange('notes', e.target.value)}
          onBlur={() => handleBlur('notes')}
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={
            errors.notes ? 'booking-notes-counter booking-notes-error' : 'booking-notes-counter'
          }
        />
        {errors.notes && (
          <p id="booking-notes-error" role="alert" className="mt-2 text-sm font-semibold text-red-700">
            {t(errors.notes)}
          </p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-4 text-base">
        {isSubmitting ? t('book.confirmingBooking') : t('book.confirmBooking')}
      </button>
    </form>
  );
}

export default BookingForm;

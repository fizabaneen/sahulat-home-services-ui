// --- Provider formatting helpers ---

// Format a single amount in Pakistani Rupees (e.g., "PKR 1,500")
export function formatPKR(amount) {
  const num = Number(amount);
  return Number.isFinite(num) ? `PKR ${num.toLocaleString('en-PK')}` : 'N/A';
}

// Format a min-max price range (e.g., "PKR 1,500 - 3,000")
export function getProviderPriceLabel(provider) {
  const min = Number(provider?.minPrice ?? provider?.priceMin ?? provider?.priceRange?.min);
  const max = Number(provider?.maxPrice ?? provider?.priceMax ?? provider?.priceRange?.max);

  if (Number.isFinite(min) && Number.isFinite(max)) {
    return `PKR ${min.toLocaleString('en-PK')} - ${max.toLocaleString('en-PK')}`;
  }
  if (Number.isFinite(min)) return formatPKR(min);
  if (Number.isFinite(max)) return formatPKR(max);
  if (provider?.price !== undefined) return formatPKR(provider.price);
  return 'Price on request';
}

// Format experience in years (e.g., "5 years")
export function formatExperienceYears(experience) {
  if (experience === undefined || experience === null || experience === '') {
    return 'Not specified';
  }
  const num = Number(experience);
  if (Number.isFinite(num)) {
    return `${num} ${num === 1 ? 'year' : 'years'}`;
  }
  return String(experience);
}

// Read a provider's service or category label safely
export function getProviderService(provider) {
  return provider?.service || provider?.category || '';
}

// Normalize a provider's served areas into an array of strings
export function getProviderAreas(provider) {
  if (Array.isArray(provider?.areas)) {
    return provider.areas.filter(Boolean);
  }
  if (typeof provider?.area === 'string' && provider.area.trim()) {
    return [provider.area.trim()];
  }
  return [];
}

// Read whether a provider is verified
export function isProviderVerified(provider) {
  return Boolean(provider?.verified ?? provider?.isVerified);
}

// --- Booking form validators (return i18n error key or "") ---

export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateName(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'errors.nameRequired';
  if (trimmed.length < 3) return 'errors.nameMin';
  if (!/^[A-Za-z\s]+$/.test(trimmed)) return 'errors.nameLettersOnly';
  return '';
}

export function validatePhone(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'errors.phoneRequired';
  if (!/^(03\d{9}|\+923\d{9})$/.test(trimmed)) return 'errors.phoneInvalid';
  return '';
}

export function validateArea(value, allowedAreas = []) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'errors.areaRequired';
  if (Array.isArray(allowedAreas) && allowedAreas.length > 0 && !allowedAreas.includes(trimmed)) {
    return 'errors.areaInvalid';
  }
  return '';
}

export function validateDate(value) {
  const trimmed = String(value || '').trim();
  if (!trimmed) return 'errors.dateRequired';
  if (trimmed < getTodayDateString()) return 'errors.datePast';
  return '';
}

export function validateSlot(value) {
  return String(value || '').trim() ? '' : 'errors.slotRequired';
}

export function validateNotes(value) {
  return String(value || '').length > 200 ? 'errors.notesMax' : '';
}

// --- localStorage booking helpers ---

const BOOKINGS_KEY = 'sahulat_bookings';
const BOOKINGS_EVENT = 'sahulat-bookings-updated';

// Safely read bookings from localStorage and sort newest first
export function readBookings() {
  try {
    const raw = localStorage.getItem(BOOKINGS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return [...parsed].sort(
      (a, b) => (Date.parse(b?.createdAt || '') || 0) - (Date.parse(a?.createdAt || '') || 0)
    );
  } catch {
    return [];
  }
}

function saveBookings(nextBookings) {
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(nextBookings));
    window.dispatchEvent(new Event(BOOKINGS_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

export function addBooking(data) {
  const newBooking = {
    id: `SAH-${Date.now().toString().slice(-6)}`,
    ...data,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };
  const next = [newBooking, ...readBookings()];
  saveBookings(next);
  return newBooking;
}

export function updateBookingStatus(bookingId, status) {
  const next = readBookings().map((b) => (b.id === bookingId ? { ...b, status } : b));
  saveBookings(next);
}

// Subscribe to booking updates across components and browser tabs
export function subscribeBookings(onChange) {
  function handleStorage(event) {
    if (event.key === null || event.key === BOOKINGS_KEY) {
      onChange();
    }
  }
  window.addEventListener(BOOKINGS_EVENT, onChange);
  window.addEventListener('storage', handleStorage);
  return () => {
    window.removeEventListener(BOOKINGS_EVENT, onChange);
    window.removeEventListener('storage', handleStorage);
  };
}

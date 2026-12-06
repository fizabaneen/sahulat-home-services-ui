// --- Provider formatting helpers ---

const SERVICE_NAMES = {
  S001: 'Plumber', S002: 'Electrician', S003: 'AC Technician', S004: 'Home Cleaner',
  S005: 'Carpenter', S006: 'Pest Control', S007: 'Home Nurse', S008: 'Lab Sample Collector',
  S009: 'Physiotherapist', S010: 'Utility Bill Agent', S011: 'Mobile Load & Internet Packages',
  S012: 'Home Tutor', S013: 'Exam Prep Tutor', S014: 'General Practitioner',
  S015: 'Dental Check-up', S016: 'Physiotherapy', S017: 'Coding Class',
};

export function normalizeProviders(data) {
  const rows = Array.isArray(data) ? data : data?.providers ?? data?.data ?? data?.items ?? [];
  if (!Array.isArray(rows)) return [];

  return rows.filter((provider) => provider && typeof provider === 'object').map((provider) => {
    const rawPriceRange = provider.priceRange ?? provider.price_range;
    const parsedRange = typeof rawPriceRange === 'string'
      ? rawPriceRange.match(/[\d,]+/g)?.map((amount) => Number(amount.replaceAll(',', '')))
      : null;
    const serviceId = provider.serviceId ?? provider.service_id;

    return {
      ...provider,
      id: provider.id ?? provider.provider_id,
      name: provider.name ?? provider.provider_name ?? provider.full_name ?? 'Service provider',
      serviceId,
      service: provider.subService ?? provider.serviceName ?? provider.service_name ?? provider.service,
      category: provider.category ?? provider.serviceCategory ?? provider.service_category,
      areas: provider.areas ?? provider.areas_served ?? provider.area,
      rating: provider.rating ?? provider.rating_avg ?? provider.average_rating,
      verified: provider.verified ?? provider.isVerified ?? provider.is_verified,
      experienceYears: provider.experienceYears ?? provider.experience_years ?? provider.years_experience ?? provider.experience,
      minPrice: provider.minPrice ?? provider.min_price ?? provider.min_price_pkr ?? provider.priceMin ?? provider.priceRange?.min ?? provider.price_range?.min ?? parsedRange?.[0],
      maxPrice: provider.maxPrice ?? provider.max_price ?? provider.max_price_pkr ?? provider.priceMax ?? provider.priceRange?.max ?? provider.price_range?.max ?? parsedRange?.[1],
      rate: provider.rate ?? provider.price ?? provider.hourly_rate,
    };
  });
}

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
  if (provider?.rate !== undefined) return formatPKR(provider.rate);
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
  const serviceId = String(provider?.serviceId ?? provider?.service_id ?? '');
  const rawService = provider?.subService || provider?.serviceName || provider?.service_name || provider?.service;
  return SERVICE_NAMES[rawService] || rawService || SERVICE_NAMES[serviceId] || provider?.category || '';
}

export function getProviderCategory(provider) {
  const category = provider?.category || provider?.serviceCategory || provider?.service_category;
  if (category && !/^S\d{3}$/.test(String(category))) return String(category);
  const serviceId = String(provider?.serviceId ?? provider?.service_id ?? category ?? '');
  if (/^S00[1-6]$/.test(serviceId)) return 'Home Services';
  if (/^S00[7-9]$/.test(serviceId) || ['S014', 'S015', 'S016'].includes(serviceId)) return 'Health';
  if (['S010', 'S011'].includes(serviceId)) return 'Bills & Top-ups';
  if (['S012', 'S013', 'S017'].includes(serviceId)) return 'Education';
  return '';
}

// Normalize a provider's served areas into an array of strings
export function getProviderAreas(provider) {
  const areas = provider?.areas ?? provider?.area;
  if (Array.isArray(areas)) {
    return areas.filter(Boolean).map(String);
  }
  if (typeof areas === 'string' && areas.trim()) {
    return areas.split(/[,;|]/).map((area) => area.trim()).filter(Boolean);
  }
  return [];
}

// Read whether a provider is verified
export function isProviderVerified(provider) {
  const value = provider?.verified ?? provider?.isVerified ?? provider?.is_verified;
  return value === true || value === 1 || String(value).toLowerCase() === 'true';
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
  if (!/^(03\d{2}-?\d{7}|\+923\d{9})$/.test(trimmed)) return 'errors.phoneInvalid';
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
  return String(value || '').length > 300 ? 'errors.notesMax' : '';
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
    id: `B${Math.floor(100000 + Math.random() * 900000)}`,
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

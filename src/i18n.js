import { createContext, createElement, useContext, useEffect, useState } from 'react';

const LANG_STORAGE_KEY = 'sahulat_lang';

// English dictionary
const en = {
  brand: 'Sahulat',
  'nav.home': 'Home',
  'nav.providers': 'Providers',
  'nav.myBookings': 'My Bookings',
  'header.openMenu': 'Open navigation menu',
  'header.closeMenu': 'Close navigation menu',
  'header.langToggleLabel': 'اردو',
  'header.langToggleAria': 'Switch language to Urdu',
  'footer.tagline': 'Trusted everyday services at your doorstep across Pakistan.',
  'footer.copyright': 'Sahulat · FemHack 2026',

  'hero.title': 'One app for everyday services',
  'hero.subtitle':
    'Find verified local professionals across Pakistan with clear pricing and quick booking.',
  'hero.searchLabel': 'Search by service or area',
  'hero.searchPlaceholder': 'e.g. Electrician, DHA Phase 5, Plumber',
  'hero.searchButton': 'Search',

  'home.categoriesTitle': 'Explore categories',
  'home.categoriesSubtitle':
    'Start with Home Services today, with more everyday categories launching soon.',
  'home.comingSoon': 'Coming soon',
  'home.browseProviders': 'Browse providers',
  'categories.homeServices.title': 'Home Services',
  'categories.homeServices.description':
    'Plumbers, electricians, AC technicians, and home cleaners near you.',
  'categories.health.title': 'Health',
  'categories.health.description':
    'Home nursing, lab sample collection, and clinic appointments.',
  'categories.billsTopups.title': 'Bills & Top-ups',
  'categories.billsTopups.description':
    'Utility bills, mobile loads, and internet packages in one place.',
  'categories.education.title': 'Education',
  'categories.education.description':
    'Verified home tutors and exam prep support for students.',

  'providers.title': 'Home Service Providers',
  'providers.subtitle':
    'Browse verified local professionals by service category and neighborhood.',
  'providers.searchLabel': 'Search',
  'providers.searchPlaceholder': 'Name, service, or area',
  'providers.serviceLabel': 'Service',
  'providers.areaLabel': 'Area',
  'providers.allOption': 'All',
  'providers.clearFilters': 'Clear filters',
  'providers.foundOne': '{count} provider found',
  'providers.foundMany': '{count} providers found',
  'providers.emptyTitle': 'No providers found',
  'providers.emptyNoData': 'No providers are listed in src/data/providers.json yet.',
  'providers.emptyFiltered': 'Try adjusting your search text or clearing the active filters.',
  'providers.viewProfile': 'View Profile',
  'providers.verified': 'Verified',
  'providers.areaNotListed': 'Area not listed',

  'profile.backToProviders': 'Back to providers',
  'profile.notFoundTitle': 'Provider not found',
  'profile.notFoundText':
    'We could not find a provider matching ID "{id}". They may have been removed or the link may be incorrect.',
  'profile.experienceSuffix': '{experience} experience',
  'profile.about': 'About',
  'profile.areasServed': 'Areas Served',
  'profile.noAreas': 'No areas listed.',
  'profile.estimatedPriceRange': 'Estimated Price Range',
  'profile.service': 'Service',
  'profile.experience': 'Experience',
  'profile.bookNow': 'Book Now',

  'book.backToProfile': 'Back to provider profile',
  'book.title': 'Book {name}',
  'book.subtitle': 'Fill in your details below to send a booking request.',
  'book.estimatedPrice': 'Estimated Price',
  'book.notFoundText': 'We could not find a provider matching ID "{id}" to book.',
  'book.browseProviders': 'Browse providers',
  'book.fullName': 'Full Name',
  'book.namePlaceholder': 'e.g. Ayesha Khan',
  'book.mobileNumber': 'Mobile Number',
  'book.phonePlaceholder': '03XXXXXXXXX or +923XXXXXXXXX',
  'book.area': 'Area',
  'book.selectArea': 'Select an area served by {name}',
  'book.preferredDate': 'Preferred Date',
  'book.timeSlot': 'Time Slot',
  'book.selectSlot': 'Select a time slot',
  'book.notesOptional': 'Notes (optional)',
  'book.notesPlaceholder': 'Describe the issue or any gate/landmark instructions...',
  'book.confirmBooking': 'Confirm Booking',
  'book.confirmingBooking': 'Confirming Booking...',
  'book.successTitle': 'Booking Request Sent!',
  'book.successMessage': 'Your booking with {name} has been saved.',
  'book.bookingId': 'Booking ID:',
  'book.viewMyBookings': 'View My Bookings',
  'book.bookAnother': 'Book another',

  'errors.nameRequired': 'Name is required.',
  'errors.nameMin': 'Name must be at least 3 characters.',
  'errors.nameLettersOnly': 'Name can contain letters and spaces only.',
  'errors.phoneRequired': 'Phone number is required.',
  'errors.phoneInvalid': 'Enter a valid Pakistani mobile (03XXXXXXXXX or +923XXXXXXXXX).',
  'errors.areaRequired': 'Please select an area.',
  'errors.areaInvalid': 'Please choose an area served by this provider.',
  'errors.dateRequired': 'Please choose a booking date.',
  'errors.datePast': 'Booking date cannot be in the past.',
  'errors.slotRequired': 'Please select a time slot.',
  'errors.notesMax': 'Notes cannot exceed 200 characters.',

  'bookings.title': 'My Bookings',
  'bookings.subtitle': 'Track your service requests and manage upcoming bookings.',
  'bookings.bookingNumber': 'Booking #{id}',
  'bookings.notesLabel': 'Notes:',
  'bookings.cancelBooking': 'Cancel booking',
  'bookings.emptyTitle': 'No bookings yet',
  'bookings.emptyDescription':
    'Once you book a local service provider, your requests will appear here.',
  'bookings.emptyTabTitle': 'No {status} bookings',
  'bookings.emptyTabDescription':
    'Try switching to another status tab or browse providers to make a new booking.',
  'bookings.showAll': 'Show all bookings',
  'bookings.modalTitle': 'Cancel booking?',
  'bookings.modalQuestion':
    'Are you sure you want to cancel your {service} booking with {provider}?',
  'bookings.keepBooking': 'Keep booking',
  'bookings.confirmCancel': 'Yes, cancel booking',
  'bookings.closeDialog': 'Close dialog',

  'status.All': 'All',
  'status.Pending': 'Pending',
  'status.Confirmed': 'Confirmed',
  'status.Completed': 'Completed',
  'status.Cancelled': 'Cancelled',

  'notFound.title': 'Page Not Found',
  'notFound.description': 'The page you requested does not exist.',
  'notFound.backHome': 'Back to Home',
};

// Urdu dictionary
const ur = {
  brand: 'سہولت',
  'nav.home': 'ہوم',
  'nav.providers': 'ماہرین',
  'nav.myBookings': 'میری بکنگز',
  'header.openMenu': 'نیویگیشن مینو کھولیں',
  'header.closeMenu': 'نیویگیشن مینو بند کریں',
  'header.langToggleLabel': 'English',
  'header.langToggleAria': 'زبان انگریزی میں تبدیل کریں',
  'footer.tagline': 'پاکستان بھر میں آپ کے گھر پر قابلِ اعتماد روزمرہ خدمات۔',
  'footer.copyright': 'سہولت · فیم ہیک 2026',

  'hero.title': 'روزمرہ خدمات کے لیے ایک ہی ایپ',
  'hero.subtitle':
    'پاکستان بھر میں تصدیق شدہ مقامی ماہرین واضح قیمتوں اور فوری بکنگ کے ساتھ تلاش کریں۔',
  'hero.searchLabel': 'خدمت یا علاقے کے لحاظ سے تلاش کریں',
  'hero.searchPlaceholder': 'مثلاً الیکٹریشن، ڈی ایچ اے فیز 5، پلمبر',
  'hero.searchButton': 'تلاش کریں',

  'home.categoriesTitle': 'زمرے دیکھیں',
  'home.categoriesSubtitle':
    'آج گھریلو خدمات سے آغاز کریں، مزید روزمرہ خدمات جلد آ رہی ہیں۔',
  'home.comingSoon': 'جلد آ رہا ہے',
  'home.browseProviders': 'ماہرین دیکھیں',
  'categories.homeServices.title': 'گھریلو خدمات',
  'categories.homeServices.description':
    'آپ کے قریب پلمبر، الیکٹریشن، اے سی ٹیکنیشن اور صفائی کے ماہرین۔',
  'categories.health.title': 'صحت',
  'categories.health.description': 'گھر پر نرسنگ، لیب ٹیسٹ سیمپل اور کلینک اپائنٹمنٹس۔',
  'categories.billsTopups.title': 'بل اور ٹاپ اپس',
  'categories.billsTopups.description':
    'یوٹیلیٹی بلز، موبائل بیلنس اور انٹرنیٹ پیکجز ایک جگہ پر۔',
  'categories.education.title': 'تعلیم',
  'categories.education.description': 'طلبہ کے لیے تصدیق شدہ ہوم ٹیوٹرز اور امتحان کی تیاری۔',

  'providers.title': 'گھریلو خدمات کے ماہرین',
  'providers.subtitle': 'خدمت اور علاقے کے لحاظ سے تصدیق شدہ مقامی ماہرین تلاش کریں۔',
  'providers.searchLabel': 'تلاش',
  'providers.searchPlaceholder': 'نام، خدمت، یا علاقہ',
  'providers.serviceLabel': 'خدمت',
  'providers.areaLabel': 'علاقہ',
  'providers.allOption': 'تمام',
  'providers.clearFilters': 'فلٹرز صاف کریں',
  'providers.foundOne': '{count} ماہر ملا',
  'providers.foundMany': '{count} ماہرین ملے',
  'providers.emptyTitle': 'کوئی ماہر نہیں ملا',
  'providers.emptyNoData': 'ابھی src/data/providers.json میں کوئی ماہر درج نہیں ہے۔',
  'providers.emptyFiltered': 'تلاش کا لفظ تبدیل کریں یا فعال فلٹرز صاف کریں۔',
  'providers.viewProfile': 'پروفائل دیکھیں',
  'providers.verified': 'تصدیق شدہ',
  'providers.areaNotListed': 'علاقہ درج نہیں ہے',

  'profile.backToProviders': 'ماہرین کی فہرست پر واپس جائیں',
  'profile.notFoundTitle': 'ماہر نہیں ملا',
  'profile.notFoundText':
    'ID "{id}" والا کوئی ماہر نہیں مل سکا۔ ہو سکتا ہے یہ ہٹا دیا گیا ہو یا لنک غلط ہو۔',
  'profile.experienceSuffix': '{experience} کا تجربہ',
  'profile.about': 'تعارف',
  'profile.areasServed': 'سروس کے علاقے',
  'profile.noAreas': 'کوئی علاقہ درج نہیں ہے۔',
  'profile.estimatedPriceRange': 'متوقع قیمت کی حد',
  'profile.service': 'خدمت',
  'profile.experience': 'تجربہ',
  'profile.bookNow': 'ابھی بک کریں',

  'book.backToProfile': 'ماہر کی پروفائل پر واپس جائیں',
  'book.title': '{name} کو بک کریں',
  'book.subtitle': 'بکنگ کی درخواست بھیجنے کے لیے نیچے اپنی تفصیلات درج کریں۔',
  'book.estimatedPrice': 'متوقع قیمت',
  'book.notFoundText': 'بکنگ کے لیے ID "{id}" والا ماہر نہیں مل سکا۔',
  'book.browseProviders': 'ماہرین دیکھیں',
  'book.fullName': 'مکمل نام',
  'book.namePlaceholder': 'مثلاً عائشہ خان',
  'book.mobileNumber': 'موبائل نمبر',
  'book.phonePlaceholder': '03XXXXXXXXX یا +923XXXXXXXXX',
  'book.area': 'علاقہ',
  'book.selectArea': '{name} کے سروس علاقوں میں سے منتخب کریں',
  'book.preferredDate': 'پسندیدہ تاریخ',
  'book.timeSlot': 'وقت کا دورانیہ',
  'book.selectSlot': 'وقت منتخب کریں',
  'book.notesOptional': 'ہدایات (اختیاری)',
  'book.notesPlaceholder': 'مسئلے کی تفصیل یا گھر کے پتے کی نشانی لکھیں...',
  'book.confirmBooking': 'بکنگ کی تصدیق کریں',
  'book.confirmingBooking': 'بکنگ محفوظ کی جا رہی ہے...',
  'book.successTitle': 'بکنگ کی درخواست بھیج دی گئی!',
  'book.successMessage': '{name} کے ساتھ آپ کی بکنگ محفوظ ہو گئی ہے۔',
  'book.bookingId': 'بکنگ آئی ڈی:',
  'book.viewMyBookings': 'میری بکنگز دیکھیں',
  'book.bookAnother': 'ایک اور بکنگ کریں',

  'errors.nameRequired': 'نام درج کرنا ضروری ہے۔',
  'errors.nameMin': 'نام کم از کم 3 حروف پر مشتمل ہونا چاہیے۔',
  'errors.nameLettersOnly': 'نام میں صرف حروف اور خالی جگہ استعمال کریں۔',
  'errors.phoneRequired': 'موبائل نمبر درج کرنا ضروری ہے۔',
  'errors.phoneInvalid': 'درست پاکستانی موبائل نمبر درج کریں (03XXXXXXXXX یا +923XXXXXXXXX)۔',
  'errors.areaRequired': 'براہِ کرم علاقہ منتخب کریں۔',
  'errors.areaInvalid': 'براہِ کرم اس ماہر کے سروس علاقوں میں سے انتخاب کریں۔',
  'errors.dateRequired': 'براہِ کرم بکنگ کی تاریخ منتخب کریں۔',
  'errors.datePast': 'بکنگ کی تاریخ ماضی کی نہیں ہو سکتی۔',
  'errors.slotRequired': 'براہِ کرم وقت کا دورانیہ منتخب کریں۔',
  'errors.notesMax': 'ہدایات 200 حروف سے زیادہ نہیں ہو سکتیں۔',

  'bookings.title': 'میری بکنگز',
  'bookings.subtitle': 'اپنی سروس درخواستوں اور آنے والی بکنگز کا جائزہ لیں۔',
  'bookings.bookingNumber': 'بکنگ #{id}',
  'bookings.notesLabel': 'ہدایات:',
  'bookings.cancelBooking': 'بکنگ منسوخ کریں',
  'bookings.emptyTitle': 'ابھی کوئی بکنگ نہیں ہے',
  'bookings.emptyDescription':
    'جب آپ کسی مقامی ماہر کو بک کریں گے تو آپ کی درخواستیں یہاں نظر آئیں گی۔',
  'bookings.emptyTabTitle': 'کوئی {status} بکنگ نہیں ہے',
  'bookings.emptyTabDescription':
    'دوسرا ٹیب دیکھیں یا نئی بکنگ کے لیے ماہرین تلاش کریں۔',
  'bookings.showAll': 'تمام بکنگز دکھائیں',
  'bookings.modalTitle': 'بکنگ منسوخ کریں؟',
  'bookings.modalQuestion':
    'کیا آپ واقعی {provider} کے ساتھ اپنی {service} کی بکنگ منسوخ کرنا چاہتے ہیں؟',
  'bookings.keepBooking': 'بکنگ برقرار رکھیں',
  'bookings.confirmCancel': 'جی ہاں، منسوخ کریں',
  'bookings.closeDialog': 'ڈائیلاگ بند کریں',

  'status.All': 'تمام',
  'status.Pending': 'زیرِ التواء',
  'status.Confirmed': 'تصدیق شدہ',
  'status.Completed': 'مکمل',
  'status.Cancelled': 'منسوخ',

  'notFound.title': 'صفحہ نہیں ملا',
  'notFound.description': 'آپ جس صفحے کی تلاش کر رہے ہیں وہ موجود نہیں ہے۔',
  'notFound.backHome': 'ہوم پر واپس جائیں',
};

const DICTIONARIES = { en, ur };
const LanguageContext = createContext(null);

// Read saved language from localStorage (defaults to "en")
function readInitialLanguage() {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY) === 'ur' ? 'ur' : 'en';
  } catch {
    return 'en';
  }
}

// Provides active language, toggleLanguage, and t("key") translation helper
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readInitialLanguage);

  // Sync <html lang="..." dir="..."> and persist choice in localStorage
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  function toggleLanguage() {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  }

  function t(key, vars = {}) {
    const dict = DICTIONARIES[lang] || en;
    let text = dict[key] ?? en[key] ?? key;
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
    return text;
  }

  return createElement(
    LanguageContext.Provider,
    { value: { lang, toggleLanguage, t } },
    children
  );
}

// Hook for accessing language state and t("key") in components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used inside a LanguageProvider');
  }
  return context;
}

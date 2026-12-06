import { createContext, createElement, useContext, useEffect, useState } from 'react';

const LANG_STORAGE_KEY = 'sahulat_lang';

// English dictionary
const en = {
  brand: 'Sahulat',
  'nav.home': 'Home',
  'nav.providers': 'Find a service',
  'nav.myBookings': 'My bookings',
  'header.openMenu': 'Open navigation menu',
  'header.closeMenu': 'Close navigation menu',
  'header.tagline': 'One app for everyday services',
  'header.cityLabel': 'Karachi',
  'header.langToggleLabel': 'اردو',
  'header.langToggleAria': 'Switch language to Urdu',
  'header.darkMode': 'Switch to dark mode',
  'header.lightMode': 'Switch to light mode',
  'header.bookingCount': '{count} saved bookings',
  'footer.tagline': 'Trusted everyday services at your doorstep across Pakistan.',
  'footer.coverage': 'Serving Clifton, DHA, Gulshan-e-Iqbal, PECHS, and more across Karachi.',
  'footer.eventHeading': 'Event',
  'footer.createdBy': 'Created by',
  'footer.socialLinksLabel': 'Fiza Baneen Khan social links',
  'footer.copyright': 'Built for FemHack 2026',

  'hero.eyebrow': 'A little help goes a long way',
  'hero.title': 'Your home, in good hands.',
  'hero.subtitle': 'Book trusted local professionals for the things that keep life moving.',
  'hero.searchLabel': 'What do you need help with?',
  'hero.searchPlaceholder': 'What do you need help with?',
  'hero.areaLabel': 'Karachi area',
  'hero.allAreas': 'All areas',
  'hero.searchButton': 'Find a pro',
  'hero.trustLine': 'Verified providers · Clear price ranges · Local support',

  'home.browseEyebrow': 'Browse by need',
  'home.categoriesTitle': 'What can we help with?',
  'home.categoriesSubtitle':
    'Choose a service area to browse local providers, compare profiles, and book with confidence.',
  'home.comingSoon': 'Coming soon',
  'home.browseProviders': 'Browse providers',
  'categories.homeServices.title': 'Home Services',
  'categories.homeServices.description':
    'Plumber, electrician, AC repair, deep cleaning, carpentry, and pest control.',
  'categories.health.title': 'Health',
  'categories.health.description':
    'GP consultation, dental check-up, home lab tests, and physiotherapy.',
  'categories.billsTopups.title': 'Bills & Top-ups',
  'categories.billsTopups.description':
    'Electricity, gas, and internet bills with convenient mobile top-ups.',
  'categories.education.title': 'Education',
  'categories.education.description':
    'Home tutors for Math, Quran, and coding classes.',

  'providers.title': 'Service Providers in Karachi',
  'providers.subtitle':
    'Compare ratings, service areas and price ranges before you book.',
  'providers.searchLabel': 'Search',
  'providers.searchPlaceholder': 'Name, service, or area',
  'providers.categoryLabel': 'Service',
  'providers.verifiedOnly': 'Verified only',
  'providers.showingCount': 'Showing {count} providers',
  'providers.resultsLabel': 'providers found',
  'providers.sortLabel': 'Sort by',
  'providers.sortTopRated': 'Top rated',
  'providers.sortPriceLow': 'Price: low to high',
  'providers.sortPriceHigh': 'Price: high to low',
  'providers.priceRange': 'Price range',
  'categoryNames.Home Services': 'Home Services',
  'categoryNames.Health': 'Health',
  'categoryNames.Bills & Top-ups': 'Bills & Top-ups',
  'categoryNames.Education': 'Education',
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
  'errors.notesMax': 'Notes cannot exceed 300 characters.',

  'bookings.title': 'My Bookings',
  'bookings.subtitle': 'Track your service requests and manage upcoming bookings.',
  'bookings.bookingNumber': 'Booking #{id}',
  'bookings.notesLabel': 'Notes:',
  'bookings.cancelBooking': 'Cancel booking',
  'bookings.confirmBookingAction': 'Confirm',
  'bookings.completeBookingAction': 'Mark completed',
  'bookings.customerDetails': 'Customer',
  'bookings.estimatedPrice': 'Estimated price',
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
  'nav.providers': 'خدمات تلاش کریں',
  'nav.myBookings': 'میری بکنگز',
  'header.openMenu': 'نیویگیشن مینو کھولیں',
  'header.closeMenu': 'نیویگیشن مینو بند کریں',
  'header.tagline': 'روزمرہ خدمات کے لیے ایک ایپ',
  'header.cityLabel': 'کراچی',
  'header.langToggleLabel': 'English',
  'header.darkMode': 'ڈارک موڈ آن کریں',
  'header.lightMode': 'لائٹ موڈ آن کریں',
  'header.langToggleAria': 'زبان انگریزی میں تبدیل کریں',
  'header.bookingCount': '{count} محفوظ بکنگز',
  'footer.tagline': 'پاکستان بھر میں آپ کے گھر پر قابلِ اعتماد روزمرہ خدمات۔',
  'footer.coverage': 'کراچی میں کلفٹن، ڈی ایچ اے، گلشنِ اقبال، پی ای سی ایچ ایس اور دیگر علاقوں میں خدمات۔',
  'footer.eventHeading': 'ایونٹ',
  'footer.createdBy': 'تیار کردہ',
  'footer.socialLinksLabel': 'فزا بینین خان کے سوشل لنکس',
  'footer.copyright': 'فیم ہیک 2026 کے لیے تیار کردہ',

  'hero.eyebrow': 'تھوڑی سی مدد بہت کام آتی ہے',
  'hero.title': 'آپ کا گھر، محفوظ ہاتھوں میں۔',
  'hero.subtitle': 'روزمرہ کے کاموں کے لیے قابلِ اعتماد مقامی ماہرین بک کریں۔',
  'hero.searchLabel': 'آپ کو کس کام میں مدد چاہیے؟',
  'hero.searchPlaceholder': 'آپ کو کس کام میں مدد چاہیے؟',
  'hero.areaLabel': 'کراچی کا علاقہ',
  'hero.allAreas': 'تمام علاقے',
  'hero.searchButton': 'ماہر تلاش کریں',
  'hero.trustLine': 'تصدیق شدہ ماہرین · واضح قیمتیں · مقامی سہولت',

  'home.browseEyebrow': 'ضرورت کے مطابق دیکھیں',
  'home.categoriesTitle': 'ہم کس کام میں مدد کر سکتے ہیں؟',
  'home.categoriesSubtitle':
    'مقامی ماہرین دیکھنے، پروفائلز کا موازنہ کرنے اور اعتماد کے ساتھ بکنگ کے لیے خدمت منتخب کریں۔',
  'home.comingSoon': 'جلد آ رہا ہے',
  'home.browseProviders': 'ماہرین دیکھیں',
  'categories.homeServices.title': 'گھریلو خدمات',
  'categories.homeServices.description':
    'پلمبر، الیکٹریشن، اے سی مرمت، گہری صفائی، بڑھئی اور کیڑے مار خدمات۔',
  'categories.health.title': 'صحت',
  'categories.health.description': 'جی پی مشورہ، دانتوں کا معائنہ، گھر پر لیب ٹیسٹ اور فزیوتھراپی۔',
  'categories.billsTopups.title': 'بل اور ٹاپ اپس',
  'categories.billsTopups.description':
    'بجلی، گیس، انٹرنیٹ بل اور موبائل ٹاپ اپ کی سہولت۔',
  'categories.education.title': 'تعلیم',
  'categories.education.description': 'ریاضی، قرآن اور کوڈنگ کے لیے ہوم ٹیوٹرز۔',

  'providers.title': 'کراچی میں خدمات کے ماہرین',
  'providers.subtitle': 'بکنگ سے پہلے ریٹنگ، سروس ایریاز اور قیمتوں کا موازنہ کریں۔',
  'providers.searchLabel': 'تلاش',
  'providers.searchPlaceholder': 'نام، خدمت، یا علاقہ',
  'providers.categoryLabel': 'خدمت',
  'providers.verifiedOnly': 'صرف تصدیق شدہ',
  'providers.showingCount': '{count} ماہرین دکھائے جا رہے ہیں',
  'providers.resultsLabel': 'ماہرین دستیاب',
  'providers.sortLabel': 'ترتیب',
  'providers.sortTopRated': 'بہترین ریٹنگ',
  'providers.sortPriceLow': 'قیمت: کم سے زیادہ',
  'providers.sortPriceHigh': 'قیمت: زیادہ سے کم',
  'providers.priceRange': 'قیمت کی حد',
  'categoryNames.Home Services': 'گھریلو خدمات',
  'categoryNames.Health': 'صحت',
  'categoryNames.Bills & Top-ups': 'بل اور ٹاپ اپس',
  'categoryNames.Education': 'تعلیم',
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
  'errors.notesMax': 'ہدایات 300 حروف سے زیادہ نہیں ہو سکتیں۔',

  'bookings.title': 'میری بکنگز',
  'bookings.subtitle': 'اپنی سروس درخواستوں اور آنے والی بکنگز کا جائزہ لیں۔',
  'bookings.bookingNumber': 'بکنگ #{id}',
  'bookings.notesLabel': 'ہدایات:',
  'bookings.cancelBooking': 'بکنگ منسوخ کریں',
  'bookings.confirmBookingAction': 'تصدیق کریں',
  'bookings.completeBookingAction': 'مکمل نشان زد کریں',
  'bookings.customerDetails': 'صارف',
  'bookings.estimatedPrice': 'متوقع قیمت',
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

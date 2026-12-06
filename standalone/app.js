const DATA_URL = "../Sahulat_Data_Pack/clean/providers.json";
const STORAGE_KEY = "sahulat-bookings-v1";
const CATEGORIES = ["Home Services", "Health", "Bills & Top-ups", "Education"];
const KARACHI_AREAS = [
  "Clifton", "DHA", "FB Area", "Gulistan-e-Johar", "Gulshan-e-Iqbal",
  "Korangi", "Lyari", "Malir", "Nazimabad", "North Nazimabad", "PECHS", "Saddar"
];

const copy = {
  en: {
    navHome: "Home", navBrowse: "Find a service", navBookings: "My bookings",
    heroEyebrow: "A little help goes a long way", heroTitle: "Your home, in good hands.",
    heroText: "Book trusted local professionals for the things that keep life moving.",
    searchPlaceholder: "What do you need help with?", searchButton: "Find a pro",
    trustLine: "Verified providers <strong>·</strong> Clear price ranges <strong>·</strong> Local support",
    categoryEyebrow: "Browse by need", categoryTitle: "What can we help with?",
    categorySub: "Everyday services, all in one place.", categoryBrowse: "Explore all",
    popularEyebrow: "Good people, great work", popularTitle: "Popular in Karachi",
    popularSub: "A few trusted pros to get you started.", allProviders: "See all providers",
    browseEyebrow: "Find your person", browseTitle: "Local pros, ready to help.",
    browseSub: "Compare ratings, service areas and price ranges before you book.",
    searchAll: "Name, service, or area", serviceFilter: "Service", areaFilter: "Area", all: "All",
    allCategories: "All categories", allAreas: "All areas", providersFound: "providers found",
    sortRating: "Top rated", sortPrice: "Price: low to high", sortExperience: "Most experienced",
    bookingsEyebrow: "Your schedule, sorted", bookingsTitle: "My bookings",
    bookingsSub: "Keep track of upcoming home services.", noBookings: "Nothing booked yet",
    noBookingsText: "Your next helpful hand is a few taps away.", startBrowse: "Find a service",
    providersCount: "providers", verified: "Verified", years: "years experience",
    from: "Price range", viewProfile: "View profile", bookNow: "Book now",
    area: "Area", service: "Service", rating: "rating", noResults: "No pros found",
    noResultsText: "Try changing your search or filters.", clearFilters: "Clear filters",
    cancel: "Cancel booking", pending: "Pending", confirmed: "Confirmed",
    completed: "Completed", cancelled: "Cancelled", location: "Karachi"
  },
  ur: {
    navHome: "گھر", navBrowse: "سروس تلاش کریں", navBookings: "میری بکنگ",
    heroEyebrow: "مدد زندگی آسان بناتی ہے", heroTitle: "آپ کا گھر، قابلِ اعتماد ہاتھوں میں۔",
    heroText: "روزمرہ کاموں کے لیے مقامی اور قابلِ اعتماد ماہرین بک کریں۔",
    searchPlaceholder: "کس کام میں مدد چاہیے؟", searchButton: "ماہر تلاش کریں",
    trustLine: "تصدیق شدہ ماہرین <strong>·</strong> واضح قیمتیں <strong>·</strong> مقامی مدد",
    categoryEyebrow: "ضرورت کے مطابق", categoryTitle: "ہم کس کام آئیں؟",
    categorySub: "روزمرہ کی تمام سروسز ایک جگہ۔", categoryBrowse: "سب دیکھیں",
    popularEyebrow: "بہترین لوگ، عمدہ کام", popularTitle: "کراچی میں مقبول",
    popularSub: "شروع کرنے کے لیے چند قابلِ اعتماد ماہرین۔", allProviders: "تمام ماہرین",
    browseEyebrow: "اپنے ماہر کو چنیں", browseTitle: "قریبی ماہرین، مدد کے لیے تیار۔",
    browseSub: "بکنگ سے پہلے ریٹنگ، علاقے اور قیمت کا موازنہ کریں۔",
    searchAll: "نام، سروس یا علاقہ", serviceFilter: "سروس", areaFilter: "علاقہ", all: "سب",
    allCategories: "تمام اقسام", allAreas: "تمام علاقے", providersFound: "ماہرین ملے",
    sortRating: "بہترین ریٹنگ", sortPrice: "قیمت: کم سے زیادہ", sortExperience: "زیادہ تجربہ",
    bookingsEyebrow: "آپ کا شیڈول", bookingsTitle: "میری بکنگ",
    bookingsSub: "اپنی آنے والی ہوم سروسز دیکھیں۔", noBookings: "ابھی کوئی بکنگ نہیں",
    noBookingsText: "آپ کی اگلی مدد صرف چند قدم دور ہے۔", startBrowse: "سروس تلاش کریں",
    providersCount: "ماہرین", verified: "تصدیق شدہ", years: "سال کا تجربہ",
    from: "قیمت کی حد", viewProfile: "پروفائل دیکھیں", bookNow: "ابھی بک کریں",
    area: "علاقہ", service: "سروس", rating: "ریٹنگ", noResults: "کوئی ماہر نہیں ملا",
    noResultsText: "تلاش یا فلٹر تبدیل کرکے دیکھیں۔", clearFilters: "فلٹر صاف کریں",
    cancel: "بکنگ منسوخ کریں", pending: "زیرِ التوا", confirmed: "تصدیق شدہ",
    completed: "مکمل", cancelled: "منسوخ", location: "کراچی"
  }
};

const state = {
  providers: [],
  page: "home",
  category: "",
  area: "",
  query: "",
  sort: "rating",
  language: "en"
};

const view = document.querySelector("#view");
const providerDialog = document.querySelector("#provider-dialog");
const providerDialogContent = document.querySelector("#provider-dialog-content");
const bookingDialog = document.querySelector("#booking-dialog");
const bookingDialogContent = document.querySelector("#booking-dialog-content");
const toast = document.querySelector("#toast");
const t = (key) => copy[state.language][key] || copy.en[key] || key;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function money(value) {
  return `PKR ${Number(value).toLocaleString("en-PK")}`;
}

function providerAreas(provider) {
  return String(provider.areas_served || "").split(";").map((area) => area.trim()).filter(Boolean);
}

function initials(name) {
  return String(name || "S").split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
}

function readBookings() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function writeBookings(bookings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

function providerCard(provider) {
  const areas = providerAreas(provider);
  const verified = provider.verified === true || provider.verified === "True";
  return `
    <article class="provider-card">
      <div class="provider-card-top">
        <span class="avatar" aria-hidden="true">${escapeHtml(initials(provider.provider_name))}</span>
        <div>
          <h3 class="provider-name">${escapeHtml(provider.provider_name)}</h3>
          <p class="provider-service">${escapeHtml(provider.service_name)} <span aria-hidden="true">·</span> ${escapeHtml(provider.category)}</p>
        </div>
      </div>
      <div class="provider-meta">
        <span class="rating"><span class="rating-star" aria-hidden="true">★</span>${Number(provider.rating_avg).toFixed(1)} ${t("rating")}</span>
        ${verified ? `<span class="verified"><span class="verified-dot" aria-hidden="true"></span>${t("verified")}</span>` : ""}
        <span>${escapeHtml(areas.slice(0, 2).join(", "))}${areas.length > 2 ? ` +${areas.length - 2}` : ""}</span>
      </div>
      <div class="provider-card-bottom">
        <span class="price-range"><small>${t("from")}</small>${money(provider.min_price_pkr)} - ${money(provider.max_price_pkr)}</span>
        <button class="text-button" type="button" data-profile="${escapeHtml(provider.provider_id)}">${t("viewProfile")} <span aria-hidden="true">→</span></button>
      </div>
    </article>`;
}

function categoryCard(category, index) {
  const categoryIcons = ["H", "+", "₨", "E"];
  const count = state.providers.filter((provider) => provider.category === category).length;
  return `
    <button class="category-card" type="button" data-category="${escapeHtml(category)}" aria-label="Browse ${escapeHtml(category)}">
      <span class="category-symbol" aria-hidden="true">${categoryIcons[index]}</span>
      <strong>${escapeHtml(category)}</strong>
      <span>${count} ${t("providersCount")}</span>
    </button>`;
}

function homePage() {
  const popular = [...state.providers].sort((a, b) => Number(b.rating_avg) - Number(a.rating_avg)).slice(0, 3);
  return `
    <div class="page-shell">
      <section class="hero reveal" aria-labelledby="hero-title">
        <img class="hero-image" src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=85" alt="A home service professional preparing tools for a repair" fetchpriority="high">
        <div class="hero-copy">
          <span class="eyebrow">${t("heroEyebrow")}</span>
          <h1 id="hero-title">${t("heroTitle")}</h1>
          <p>${t("heroText")}</p>
          <form class="search-box" id="hero-search">
            <label class="visually-hidden" for="hero-query">${t("searchPlaceholder")}</label>
            <input id="hero-query" name="query" type="search" placeholder="${t("searchPlaceholder")}" autocomplete="off">
            <button class="primary-button" type="submit">${t("searchButton")} <span aria-hidden="true">→</span></button>
          </form>
          <div class="hero-note"><strong>✓</strong> <span>${t("trustLine")}</span></div>
        </div>
      </section>

      <section class="section reveal-delay" aria-labelledby="category-title">
        <div class="section-heading">
          <div><span class="eyebrow">${t("categoryEyebrow")}</span><h2 id="category-title">${t("categoryTitle")}</h2><p>${t("categorySub")}</p></div>
          <button class="text-button" type="button" data-page="browse">${t("categoryBrowse")} <span aria-hidden="true">→</span></button>
        </div>
        <div class="category-grid">${CATEGORIES.map(categoryCard).join("")}</div>
      </section>

      <section class="section" aria-labelledby="popular-title">
        <div class="section-heading">
          <div><span class="eyebrow">${t("popularEyebrow")}</span><h2 id="popular-title">${t("popularTitle")}</h2><p>${t("popularSub")}</p></div>
          <button class="text-button" type="button" data-page="browse">${t("allProviders")} <span aria-hidden="true">→</span></button>
        </div>
        <div class="provider-grid">${popular.map(providerCard).join("")}</div>
      </section>
    </div>`;
}

function filteredProviders() {
  const query = state.query.trim().toLocaleLowerCase();
  const filtered = state.providers.filter((provider) => {
    const matchesCategory = !state.category || provider.category === state.category;
    const matchesArea = !state.area || providerAreas(provider).includes(state.area);
    const searchable = [provider.provider_name, provider.service_name, provider.category, ...providerAreas(provider)].join(" ").toLocaleLowerCase();
    return matchesCategory && matchesArea && (!query || searchable.includes(query));
  });
  if (state.sort === "price") filtered.sort((a, b) => Number(a.min_price_pkr) - Number(b.min_price_pkr));
  else if (state.sort === "experience") filtered.sort((a, b) => Number(b.years_experience) - Number(a.years_experience));
  else filtered.sort((a, b) => Number(b.rating_avg) - Number(a.rating_avg));
  return filtered;
}

function browsePage() {
  const providers = filteredProviders();
  const categories = ["", ...CATEGORIES];
  const areas = ["", ...KARACHI_AREAS];
  return `
    <div class="page-shell">
      <section class="page-intro">
        <div><span class="eyebrow">${t("browseEyebrow")}</span><h1 class="page-title">${t("browseTitle")}</h1><p>${t("browseSub")}</p></div>
      </section>
      <section aria-label="Provider filters">
        <div class="filter-bar">
          <div class="filter-field">
            <label for="filter-query">Search</label>
            <input id="filter-query" type="search" value="${escapeHtml(state.query)}" placeholder="${t("searchAll")}">
          </div>
          <div class="filter-field">
            <label for="filter-category">${t("serviceFilter")}</label>
            <select id="filter-category"><option value="">${t("all")}</option>${categories.slice(1).map((category) => `<option value="${escapeHtml(category)}" ${category === state.category ? "selected" : ""}>${escapeHtml(category)}</option>`).join("")}</select>
          </div>
          <div class="filter-field">
            <label for="filter-area">${t("areaFilter")}</label>
            <select id="filter-area"><option value="">${t("all")}</option>${areas.slice(1).map((area) => `<option value="${escapeHtml(area)}" ${area === state.area ? "selected" : ""}>${escapeHtml(area)}</option>`).join("")}</select>
          </div>
          <button class="clear-filters-button" type="button" id="clear-filters"><span aria-hidden="true">↺</span>${t("clearFilters")}</button>
        </div>
        <div class="results-row">
          <span><strong>${providers.length}</strong> ${t("providersFound")}</span>
          <div class="results-controls">
            <span>${state.area ? escapeHtml(state.area) : t("location")}</span>
            <label class="sort-control" for="filter-sort">Sort by
              <select id="filter-sort"><option value="rating" ${state.sort === "rating" ? "selected" : ""}>${t("sortRating")}</option><option value="price" ${state.sort === "price" ? "selected" : ""}>${t("sortPrice")}</option><option value="experience" ${state.sort === "experience" ? "selected" : ""}>${t("sortExperience")}</option></select>
            </label>
          </div>
        </div>
        ${providers.length ? `<div class="provider-grid">${providers.map(providerCard).join("")}</div>` : `<div class="empty-state"><h3>${t("noResults")}</h3><p>${t("noResultsText")}</p><button class="secondary-button" type="button" id="clear-filters">${t("clearFilters")}</button></div>`}
      </section>
    </div>`;
}

function bookingPage() {
  const bookings = readBookings().sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (!bookings.length) {
    return `<div class="page-shell bookings-wrap"><section class="page-intro"><div><span class="eyebrow">${t("bookingsEyebrow")}</span><h1 class="page-title">${t("bookingsTitle")}</h1><p>${t("bookingsSub")}</p></div></section><div class="empty-state"><h3>${t("noBookings")}</h3><p>${t("noBookingsText")}</p><button class="primary-button" type="button" data-page="browse">${t("startBrowse")} <span aria-hidden="true">→</span></button></div></div>`;
  }
  return `
    <div class="page-shell bookings-wrap">
      <section class="page-intro"><div><span class="eyebrow">${t("bookingsEyebrow")}</span><h1 class="page-title">${t("bookingsTitle")}</h1><p>${t("bookingsSub")}</p></div><button class="secondary-button" type="button" data-page="browse">+ ${t("startBrowse")}</button></section>
      <div class="booking-list">${bookings.map((booking) => {
        const statusKey = booking.status.toLowerCase();
        const dateLabel = new Date(`${booking.date}T00:00:00`).toLocaleDateString(state.language === "ur" ? "ur-PK" : "en-PK", { day: "numeric", month: "short", year: "numeric" });
        return `<article class="booking-item">
          <div class="booking-item-main"><span class="avatar" aria-hidden="true">${escapeHtml(initials(booking.providerName))}</span><div class="booking-item-copy"><h3>${escapeHtml(booking.serviceName)} <span aria-hidden="true">·</span> ${escapeHtml(booking.providerName)}</h3><p>${escapeHtml(dateLabel)} at ${escapeHtml(booking.time)} <span aria-hidden="true">·</span> ${escapeHtml(booking.area)}<br>${escapeHtml(booking.customerName)} <span aria-hidden="true">·</span> ${escapeHtml(booking.phone)}</p></div></div>
          <div class="booking-item-actions"><span class="status status-${escapeHtml(statusKey)}">${t(statusKey)}</span>${booking.status !== "Cancelled" && booking.status !== "Completed" ? `<button class="cancel-button" type="button" data-cancel="${escapeHtml(booking.id)}">${t("cancel")}</button>` : ""}</div>
        </article>`;
      }).join("")}</div>
    </div>`;
}

function render() {
  document.documentElement.lang = state.language === "ur" ? "ur" : "en";
  document.documentElement.dir = state.language === "ur" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = t(element.dataset.i18n); });
  document.querySelectorAll(".nav-link").forEach((button) => {
    button.setAttribute("aria-label", t(button.querySelector("[data-i18n]").dataset.i18n));
  });
  document.querySelector("#language-toggle").textContent = state.language === "en" ? "اردو" : "English";
  document.querySelector("#language-toggle").setAttribute("aria-label", state.language === "en" ? "Switch to Urdu" : "Switch to English");
  document.querySelectorAll(".nav-link").forEach((button) => button.classList.toggle("is-active", button.dataset.page === state.page));
  view.innerHTML = state.page === "browse" ? browsePage() : state.page === "bookings" ? bookingPage() : homePage();
  view.focus({ preventScroll: true });
}

function openProfile(providerId) {
  const provider = state.providers.find((entry) => entry.provider_id === providerId);
  if (!provider) return;
  const verified = provider.verified === true || provider.verified === "True";
  const areas = providerAreas(provider);
  providerDialogContent.innerHTML = `
    <button class="dialog-close" type="button" data-close="provider" aria-label="Close profile">×</button>
    <div class="profile-heading"><span class="avatar large" aria-hidden="true">${escapeHtml(initials(provider.provider_name))}</span><div><h2 id="provider-dialog-title">${escapeHtml(provider.provider_name)}</h2><p>${escapeHtml(provider.service_name)} <span aria-hidden="true">·</span> ${escapeHtml(provider.category)}</p>${verified ? `<p class="verified"><span class="verified-dot" aria-hidden="true"></span>${t("verified")}</p>` : ""}</div></div>
    <div class="profile-stats"><div class="profile-stat"><strong><span class="rating-star" aria-hidden="true">★</span>${Number(provider.rating_avg).toFixed(1)}</strong><span>Customer ${t("rating")}</span></div><div class="profile-stat"><strong>${Number(provider.years_experience)} ${t("years")}</strong><span>Local expertise</span></div><div class="profile-stat"><strong>${verified ? t("verified") : "Sahulat listed"}</strong><span>Provider status</span></div></div>
    <section class="dialog-section"><h3>Areas served</h3><div class="area-chips">${areas.map((area) => `<span class="area-chip">${escapeHtml(area)}</span>`).join("")}</div></section>
    <section class="dialog-section"><h3>About this service</h3><p style="margin:0;color:#65756a;font-size:13px;line-height:1.6">${escapeHtml(provider.service_name)} from a local ${escapeHtml(provider.category.toLowerCase())} professional. The provider confirms the final quote before work begins.</p></section>
    <div class="profile-actions"><span class="profile-price"><small>${t("from")}</small>${money(provider.min_price_pkr)} - ${money(provider.max_price_pkr)}</span><button class="primary-button" type="button" data-book-provider="${escapeHtml(provider.provider_id)}">${t("bookNow")} <span aria-hidden="true">→</span></button></div>`;
  providerDialog.showModal();
  providerDialog.querySelector(".dialog-close").focus();
}

function openBooking(providerId) {
  const provider = state.providers.find((entry) => entry.provider_id === providerId);
  if (!provider) return;
  const areaOptions = providerAreas(provider);
  const today = new Date();
  const minDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  bookingDialogContent.innerHTML = `
    <button class="dialog-close" type="button" data-close="booking" aria-label="Close booking form">×</button>
    <h2 class="form-title" id="booking-dialog-title">Book ${escapeHtml(provider.service_name)}</h2>
    <p class="form-subtitle">${escapeHtml(provider.provider_name)} <span aria-hidden="true">·</span> ${money(provider.min_price_pkr)} - ${money(provider.max_price_pkr)}</p>
    <div class="form-provider-note">Your provider will confirm the final price before starting the service.</div>
    <form id="booking-form" novalidate>
      <input type="hidden" name="providerId" value="${escapeHtml(provider.provider_id)}">
      <div class="form-grid">
        <div class="field"><label for="customer-name">Full name *</label><input id="customer-name" name="customerName" autocomplete="name" required minlength="2"><small data-error="customerName"></small></div>
        <div class="field"><label for="customer-phone">Phone number *</label><input id="customer-phone" name="phone" type="tel" inputmode="tel" placeholder="03XXXXXXXXX" autocomplete="tel" required><small data-error="phone"></small></div>
        <div class="field"><label for="booking-area">${t("area")} *</label><select id="booking-area" name="area" required><option value="">Choose your area</option>${areaOptions.map((area) => `<option value="${escapeHtml(area)}">${escapeHtml(area)}</option>`).join("")}</select><small data-error="area"></small></div>
        <div class="field"><label for="booking-date">Date *</label><input id="booking-date" name="date" type="date" min="${minDate}" required><small data-error="date"></small></div>
        <div class="field full"><label for="booking-time">Time slot *</label><select id="booking-time" name="time" required><option value="">Choose a time</option><option>9:00 AM - 12:00 PM</option><option>12:00 PM - 3:00 PM</option><option>3:00 PM - 6:00 PM</option><option>6:00 PM - 9:00 PM</option></select><small data-error="time"></small></div>
        <div class="field full"><label for="booking-notes">What do you need done? *</label><textarea id="booking-notes" name="notes" required minlength="8" maxlength="300" placeholder="Share a few details so your provider can come prepared."></textarea><small data-error="notes"></small></div>
      </div>
      <button class="primary-button form-submit" type="submit">Confirm booking <span aria-hidden="true">→</span></button>
    </form>`;
  providerDialog.close();
  bookingDialog.showModal();
  bookingDialog.querySelector("#customer-name").focus();
}

function validateBooking(form) {
  const values = Object.fromEntries(new FormData(form).entries());
  const errors = {};
  if (values.customerName.trim().length < 2) errors.customerName = "Enter your full name (at least 2 characters).";
  if (!/^(03\d{9}|\+923\d{9})$/.test(values.phone.replace(/[\s-]/g, ""))) errors.phone = "Use a valid Pakistan mobile number, e.g. 03XXXXXXXXX.";
  if (!values.area) errors.area = "Choose the service area.";
  if (!values.date || values.date < new Date().toLocaleDateString("en-CA")) errors.date = "Choose today or a future date.";
  if (!values.time) errors.time = "Choose a time slot.";
  if (values.notes.trim().length < 8) errors.notes = "Add at least 8 characters about the work needed.";
  for (const [name, message] of Object.entries(errors)) {
    const field = form.elements.namedItem(name);
    field.setAttribute("aria-invalid", "true");
    form.querySelector(`[data-error="${name}"]`).textContent = message;
  }
  for (const field of form.querySelectorAll("input, select, textarea")) {
    field.addEventListener("input", () => {
      field.removeAttribute("aria-invalid");
      const error = form.querySelector(`[data-error="${field.name}"]`);
      if (error) error.textContent = "";
    }, { once: true });
  }
  return { values, errors };
}

function saveBooking(form) {
  const { values, errors } = validateBooking(form);
  if (Object.keys(errors).length) {
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }
  const provider = state.providers.find((entry) => entry.provider_id === values.providerId);
  const booking = {
    id: `SB-${Date.now()}`,
    providerId: provider.provider_id,
    providerName: provider.provider_name,
    serviceName: provider.service_name,
    customerName: values.customerName.trim(),
    phone: values.phone.trim(),
    area: values.area,
    date: values.date,
    time: values.time,
    notes: values.notes.trim(),
    status: "Pending",
    createdAt: new Date().toISOString()
  };
  try {
    writeBookings([booking, ...readBookings()]);
  } catch {
    showToast("Could not save your booking. Please check browser storage and try again.");
    return;
  }
  bookingDialog.close();
  state.page = "bookings";
  render();
  showToast("Booking request sent. You can track it in My bookings.");
}

function handleClick(event) {
  const pageButton = event.target.closest("[data-page]");
  const categoryButton = event.target.closest("[data-category]");
  const profileButton = event.target.closest("[data-profile]");
  const bookButton = event.target.closest("[data-book-provider]");
  const cancelButton = event.target.closest("[data-cancel]");
  const closeButton = event.target.closest("[data-close]");
  if (pageButton) {
    state.page = pageButton.dataset.page;
    if (state.page === "browse") state.category = "";
    render();
  } else if (categoryButton) {
    state.category = categoryButton.dataset.category;
    state.query = "";
    state.page = "browse";
    render();
  } else if (profileButton) {
    openProfile(profileButton.dataset.profile);
  } else if (bookButton) {
    openBooking(bookButton.dataset.bookProvider);
  } else if (cancelButton) {
    const bookings = readBookings().map((booking) => booking.id === cancelButton.dataset.cancel ? { ...booking, status: "Cancelled" } : booking);
    writeBookings(bookings);
    render();
    showToast("Booking cancelled.");
  } else if (closeButton?.dataset.close === "provider") {
    providerDialog.close();
  } else if (closeButton?.dataset.close === "booking") {
    bookingDialog.close();
  } else if (event.target.closest("#clear-filters")) {
    state.query = "";
    state.category = "";
    state.area = "";
    state.sort = "rating";
    render();
  }
}

document.addEventListener("click", handleClick);
document.addEventListener("submit", (event) => {
  if (event.target.id === "hero-search") {
    event.preventDefault();
    state.query = new FormData(event.target).get("query").trim();
    state.page = "browse";
    render();
  } else if (event.target.id === "booking-form") {
    event.preventDefault();
    saveBooking(event.target);
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "filter-query") {
    state.query = event.target.value;
    const cursor = event.target.selectionStart;
    render();
    const input = document.querySelector("#filter-query");
    input.focus();
    input.setSelectionRange(cursor, cursor);
  }
});

document.addEventListener("change", (event) => {
  if (event.target.id === "filter-category") state.category = event.target.value;
  if (event.target.id === "filter-area") state.area = event.target.value;
  if (event.target.id === "filter-sort") state.sort = event.target.value;
  if (["filter-category", "filter-area", "filter-sort"].includes(event.target.id)) render();
});

document.querySelector("#language-toggle").addEventListener("click", () => {
  state.language = state.language === "en" ? "ur" : "en";
  render();
});

providerDialog.addEventListener("click", (event) => {
  if (event.target === providerDialog) providerDialog.close();
});
bookingDialog.addEventListener("click", (event) => {
  if (event.target === bookingDialog) bookingDialog.close();
});

async function init() {
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`Provider data request failed: ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error("Provider data is empty or invalid.");
    state.providers = data.filter((provider) => provider.provider_id && provider.provider_name && provider.service_name);
    render();
  } catch (error) {
    console.error(error);
    view.innerHTML = `<section class="error-state"><h2>Provider list could not load</h2><p>Start a local web server from the workspace folder so the app can read <code>Sahulat_Data_Pack/clean/providers.json</code>. For example: <code>python -m http.server 5500</code></p></section>`;
  }
}

init();
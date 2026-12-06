import { BrowserRouter, Link, Outlet, Route, Routes } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './i18n';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Providers from './pages/Providers';
import ProviderProfile from './pages/ProviderProfile';
import Book from './pages/Book';
import MyBookings from './pages/MyBookings';

// Shared page shell: Header + active route (Outlet) + Footer
function Layout() {
  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-hidden bg-white">
      <Header />
      <div className="w-full max-w-full min-w-0 flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

// Fallback 404 page
function NotFound() {
  const { t } = useLanguage();
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:px-8">
      <h1 className="text-2xl font-bold text-ink">{t('notFound.title')}</h1>
      <p className="mt-2 text-base text-body">{t('notFound.description')}</p>
      <Link to="/" className="btn-primary mt-4">
        {t('notFound.backHome')}
      </Link>
    </main>
  );
}

// Root router wrapping all pages in LanguageProvider and Layout
function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/providers" element={<Providers />} />
            <Route path="/providers/:id" element={<ProviderProfile />} />
            <Route path="/book/:id" element={<Book />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;

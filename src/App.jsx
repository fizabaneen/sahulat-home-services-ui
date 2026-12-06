import { BrowserRouter, Link, Outlet, Route, Routes } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './i18n';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Providers from './pages/Providers';
import ProviderProfile from './pages/ProviderProfile';
import Book from './pages/Book';
import MyBookings from './pages/MyBookings';

function Layout() {
  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-hidden">
      <div className="ambient-particles" aria-hidden="true">
        <span>✦</span><span>☾</span><span>★</span><span>✦</span>
        <span>☾</span><span>✦</span><span>★</span><span>☾</span>
      </div>
      <div className="relative z-10 flex min-h-screen w-full max-w-full flex-col">
        <Header />
        <div className="w-full max-w-full min-w-0 flex-1">
          <Outlet />
        </div>
        <Footer />
      </div>
    </div>
  );
}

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

import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AuroraBackground from './components/AuroraBackground';
import { CustomCursor, ScrollProgress, Navbar, Footer } from './components/index.js';
import LoadingScreen from './components/LoadingScreen';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import PortfolioPage from './pages/PortfolioPage';
import PricingPage from './pages/PricingPage';
import WaaSPage from './pages/WaaSPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { SERVICES, BLOG_POSTS } from './data/index.js';
import './index.css';

// ---- URL <-> page name ----
const PAGES = ['services', 'portfolio', 'waas', 'pricing', 'blog', 'about', 'contact'];

function pageToPath(p) {
  if (p.startsWith('service_')) return `/services/${p.replace('service_', '')}`;
  if (p.startsWith('blog_')) return `/blog/${p.replace('blog_', '')}`;
  return PAGES.includes(p) ? `/${p}` : '/';
}

function pathToPage(path) {
  const [section, id] = path.split('/').filter(Boolean);
  if (section === 'services' && id) return SERVICES.some((s) => s.id === id) ? `service_${id}` : 'services';
  if (section === 'blog' && id) return /^\d+$/.test(id) && BLOG_POSTS[Number(id)] ? `blog_${Number(id)}` : 'blog';
  return PAGES.includes(section) ? section : 'home';
}

// Only show loading screen once per browser session
const LOADING_KEY = 'aquron_loaded';

export default function App() {
  // The URL decides which page is shown, so refresh and shared links work
  const [page, setPage] = useState(() => pathToPage(window.location.pathname));

  // Loading screen: show once per session
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem(LOADING_KEY);
    } catch {
      return true;
    }
  });

  const handleLoadingDone = useCallback(() => {
    try { sessionStorage.setItem(LOADING_KEY, '1'); } catch {}
    setLoading(false);
  }, []);

  const go = useCallback((p) => {
    const path = pageToPath(p);
    if (path !== window.location.pathname) window.history.pushState(null, '', path);
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Browser back / forward: show the page that matches the URL
  useEffect(() => {
    const onPopState = () => setPage(pathToPage(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const renderPage = () => {
    if (page.startsWith('service_')) return <ServiceDetailPage id={page.replace('service_', '')} go={go} />;
    if (page.startsWith('blog_')) return <BlogDetailPage id={parseInt(page.replace('blog_', ''))} go={go} />;
    switch (page) {
      case 'services':  return <ServicesPage go={go} />;
      case 'portfolio': return <PortfolioPage go={go} />;
      case 'waas':      return <WaaSPage go={go} />;
      case 'pricing':   return <PricingPage go={go} />;
      case 'blog':      return <BlogPage go={go} />;
      case 'about':     return <AboutPage go={go} />;
      case 'contact':   return <ContactPage go={go} />;
      default:          return <HomePage go={go} />;
    }
  };

  const pageKey = page.startsWith('blog_') ? 'blog_d' : page.startsWith('service_') ? 'svc_d' : page;

  return (
    <>
      {/* Loading screen — renders on top of everything */}
      <AnimatePresence>{loading && <LoadingScreen onDone={handleLoadingDone} />}</AnimatePresence>

      <div style={{ minHeight: '100vh', background: 'var(--bg)', position: 'relative' }}>
        <CustomCursor />
        <ScrollProgress />
        <AuroraBackground />
        <div className="tech-grid" />
        <Navbar page={page} go={go} />
        <AnimatePresence mode="wait">
          <motion.main key={pageKey}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: .38, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative', zIndex: 2 }}>
            {renderPage()}
          </motion.main>
        </AnimatePresence>
        <Footer go={go} />
      </div>
    </>
  );
}

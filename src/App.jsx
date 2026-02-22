import { Routes, Route, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import Layout from './components/layout/Layout';
import { FooterBar } from './components/layout/Footer';

// Pages - eager load for Phase 1
import HomePage from './components/pages/HomePage';
import AboutPage from './components/pages/AboutPage';
import GigsPage from './components/pages/GigsPage';
import ContactPage from './components/pages/ContactPage';

// Pages - lazy load for later phases
const GigDetailPage = lazy(() => import('./components/pages/GigDetailPage'));
const ArchivePage = lazy(() => import('./components/pages/ArchivePage'));
const SetlistsPage = lazy(() => import('./components/pages/SetlistsPage'));
const TimelinePage = lazy(() => import('./components/pages/TimelinePage'));
const MediaPage = lazy(() => import('./components/pages/MediaPage'));
const BlogPage = lazy(() => import('./components/pages/BlogPage'));
const BlogPostPage = lazy(() => import('./components/pages/BlogPostPage'));
const CommunityPage = lazy(() => import('./components/pages/CommunityPage'));
const MerchPage = lazy(() => import('./components/pages/MerchPage'));
const SongsPage = lazy(() => import('./components/pages/SongsPage'));
const StatsPage = lazy(() => import('./components/pages/StatsPage'));
const PrivacyPage = lazy(() => import('./components/pages/PrivacyPage'));
const CookiePage = lazy(() => import('./components/pages/CookiePage'));
const NotFoundPage = lazy(() => import('./components/pages/NotFoundPage'));

// Admin - lazy load
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));
const ContentManager = lazy(() => import('./components/admin/ContentManager'));
const GuestListManager = lazy(() => import('./components/admin/GuestListManager'));
const BlogEditor = lazy(() => import('./components/admin/BlogEditor'));
const MerchManager = lazy(() => import('./components/admin/MerchManager'));
const AgentPanel = lazy(() => import('./components/admin/AgentPanel'));

function Loading() {
  return (
    <div className="loading">
      <div className="loading-spinner" />
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/backstage');

  return (
    <Suspense fallback={<Loading />}>
      <ScrollToTop />
      {!isAdmin && <FooterBar />}
      <Routes>
        <Route element={<Layout />}>
          {/* Public */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/shows" element={<GigsPage />} />
          <Route path="/shows/:id" element={<GigDetailPage />} />
          <Route path="/archive" element={<ArchivePage />} />
          <Route path="/setlists" element={<SetlistsPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="/songs" element={<SongsPage />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/merch" element={<MerchPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/cookies" element={<CookiePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Admin (no public layout) */}
        <Route path="/backstage" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="content" element={<ContentManager />} />
          <Route path="guests" element={<GuestListManager />} />
          <Route path="blog/new" element={<BlogEditor />} />
          <Route path="blog/:id/edit" element={<BlogEditor />} />
          <Route path="merch" element={<MerchManager />} />
          <Route path="agents" element={<AgentPanel />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

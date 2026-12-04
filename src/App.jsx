import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useApp } from './lib/app-context.jsx';
import { Layout } from './components/Layout.jsx';
import { Loading, DashboardSkeleton, ListSkeleton, DetailSkeleton, ReportSkeleton } from './components/ui.jsx';

// Each page is its own chunk, so the first visit loads only the page it opens.
const named = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })));
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));
const Today = lazy(() => import('./pages/Today.jsx'));
const Enquiries = lazy(() => import('./pages/Enquiries.jsx'));
const EnquiryDetail = lazy(() => import('./pages/EnquiryDetail.jsx'));
const Quotes = named(() => import('./pages/Quotes.jsx'), 'Quotes');
const FollowUps = named(() => import('./pages/Quotes.jsx'), 'FollowUps');
const Jobs = named(() => import('./pages/Jobs.jsx'), 'Jobs');
const JobDetail = named(() => import('./pages/Jobs.jsx'), 'JobDetail');
const Report = lazy(() => import('./pages/Report.jsx'));
const Settings = lazy(() => import('./pages/Settings.jsx'));

// While a page's code arrives, show the same skeleton it shows while its data arrives.
const page = (el, fallback = <ListSkeleton />) => <Suspense fallback={fallback}>{el}</Suspense>;

function RequireAuth({ children }) {
  const { ready } = useApp();
  if (!ready) return <Loading />;
  return children;
}

function OfficeOnly({ children }) {
  const { user } = useApp();
  return user?.role === 'jobsheets' ? <Navigate to="/jobs" replace /> : children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route path="/signup" element={<Navigate to="/" replace />} />
      <Route path="/invite/:token" element={<Navigate to="/" replace />} />
      <Route element={<RequireAuth><Layout /></RequireAuth>}>
        <Route index element={page(<OfficeOnly><Dashboard /></OfficeOnly>, <DashboardSkeleton />)} />
        <Route path="today" element={page(<OfficeOnly><Today /></OfficeOnly>)} />
        <Route path="enquiries" element={page(<OfficeOnly><Enquiries /></OfficeOnly>)} />
        <Route path="enquiries/:id" element={page(<OfficeOnly><EnquiryDetail /></OfficeOnly>, <DetailSkeleton />)} />
        <Route path="quotes" element={page(<OfficeOnly><Quotes /></OfficeOnly>)} />
        <Route path="follow-ups" element={page(<OfficeOnly><FollowUps /></OfficeOnly>)} />
        <Route path="jobs" element={page(<Jobs />)} />
        <Route path="jobs/:id" element={page(<JobDetail />, <DetailSkeleton />)} />
        <Route path="report" element={page(<OfficeOnly><Report /></OfficeOnly>, <ReportSkeleton />)} />
        <Route path="settings" element={page(<OfficeOnly><Settings /></OfficeOnly>)} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

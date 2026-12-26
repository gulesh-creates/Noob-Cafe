import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';

const MenuPage = lazy(() =>
  import('./pages/MenuPage').then((m) => ({ default: m.MenuPage }))
);
const VibePage = lazy(() =>
  import('./pages/VibePage').then((m) => ({ default: m.VibePage }))
);
const StoryPage = lazy(() =>
  import('./pages/StoryPage').then((m) => ({ default: m.StoryPage }))
);
const VisitPage = lazy(() =>
  import('./pages/VisitPage').then((m) => ({ default: m.VisitPage }))
);

const PageFallback: React.FC = () => (
  <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
    <p className="text-sm font-semibold text-[var(--ink-muted)]">Loading…</p>
  </div>
);

export const App: React.FC = () => {
  return (
    <OrderProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/menu"
              element={
                <Suspense fallback={<PageFallback />}>
                  <MenuPage />
                </Suspense>
              }
            />
            <Route
              path="/vibe"
              element={
                <Suspense fallback={<PageFallback />}>
                  <VibePage />
                </Suspense>
              }
            />
            <Route
              path="/story"
              element={
                <Suspense fallback={<PageFallback />}>
                  <StoryPage />
                </Suspense>
              }
            />
            <Route
              path="/visit"
              element={
                <Suspense fallback={<PageFallback />}>
                  <VisitPage />
                </Suspense>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </OrderProvider>
  );
};

export default App;

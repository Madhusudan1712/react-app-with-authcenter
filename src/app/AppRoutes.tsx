// src/app/Routes.tsx
import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Loading from '../pages/common/loading/Loading';

// Lazy loading your components
const HomePage = lazy(() => import('../pages/home/HomeRoutes'));
const NotFoundPage = lazy(() => import('../pages/common/notFound/NotFoundPage'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loading/>}>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home/*" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

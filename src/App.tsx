import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Auth from '@/pages/Auth';
import Home from '@/pages/Home';
import RouteGuard from '@/routes/RouteGuard';
import PublicOnly from '@/routes/PublicOnly';
import FallbackRedirect from '@/routes/FallbackRedirect';
import AppShell from '@/components/layout/app-shell';
import EnrollmentFlow from './pages/enrollment-flow';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicOnly />}>
          <Route path="/auth" element={<Auth />} />
        </Route>

        <Route element={<RouteGuard />}>
          <Route element={<AppShell />}>
            <Route path="/enroll" element={<EnrollmentFlow />} />
          </Route>
        </Route>

        <Route path="*" element={<FallbackRedirect />} />
      </Routes>
    </BrowserRouter>
  );
}

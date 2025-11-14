import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import DashboardAgriculteur from './pages/DashboardAgriculteur';
import DashboardTechnicien from './pages/DashboardTechnicien';
import DashboardAdmin from './pages/DashboardAdmin';
import Capteurs from './pages/Capteurs';
import Alertes from './pages/Alertes';
import Acteurs from './pages/Acteurs';
import Parametres from './pages/Parametres';
import NotFound from './pages/NotFound';
import RoleGuard from './components/RoleGuard';
import { seedLocalStorage } from './utils/localStorage';

function App() {
  useEffect(() => {
    seedLocalStorage();
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="capteurs" element={<Capteurs />} />
          <Route path="alertes" element={<Alertes />} />
          <Route
            path="acteurs"
            element={
              <RoleGuard allowedRoles={['Admin']}>
                <Acteurs />
              </RoleGuard>
            }
          />
          <Route path="parametres" element={<Parametres />} />
        </Route>

        <Route
          path="/dashboard/agr"
          element={
            <RoleGuard allowedRoles={['Agriculteur']}>
              <Dashboard />
            </RoleGuard>
          }
        >
          <Route index element={<DashboardAgriculteur />} />
        </Route>

        <Route
          path="/dashboard/tech"
          element={
            <RoleGuard allowedRoles={['Technicien']}>
              <Dashboard />
            </RoleGuard>
          }
        >
          <Route index element={<DashboardTechnicien />} />
        </Route>

        <Route
          path="/dashboard/admin"
          element={
            <RoleGuard allowedRoles={['Admin']}>
              <Dashboard />
            </RoleGuard>
          }
        >
          <Route index element={<DashboardAdmin />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;

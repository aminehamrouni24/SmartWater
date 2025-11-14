import React, { useState, useEffect } from 'react';
import { useNavigate, Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import AgriculteurDashboard from '../components/AgriculteurDashboard';
import TechnicienDashboard from '../components/TechnicienDashboard';
import AdminDashboard from '../components/AdminDashboard';
import { getCurrentActor } from '../utils/localStorage';

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentActor, setCurrentActor] = useState(null);

  useEffect(() => {
    const actor = getCurrentActor();
    if (!actor) {
      navigate('/');
      return;
    }
    setCurrentActor(actor);
  }, [navigate]);

  const isMainDashboard = location.pathname === '/dashboard';

  if (!currentActor) {
    return null;
  }

  const renderRoleDashboard = () => {
    switch (currentActor.role) {
      case 'Agriculteur':
        return <AgriculteurDashboard />;
      case 'Technicien':
        return <TechnicienDashboard />;
      case 'Admin':
        return <AdminDashboard />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header currentActor={currentActor} />

        <main className="flex-1 p-6">
          {isMainDashboard ? renderRoleDashboard() : <Outlet />}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

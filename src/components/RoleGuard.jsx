import { Navigate } from 'react-router-dom';
import { getCurrentActor } from '../utils/localStorage';

const RoleGuard = ({ children, allowedRoles }) => {
  const currentActor = getCurrentActor();

  if (!currentActor) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentActor.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md text-center">
          <div className="text-6xl mb-4">🚫</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Accès refusé
          </h2>
          <p className="text-gray-600 mb-6">
            Vous n'avez pas les permissions nécessaires pour accéder à cette page.
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Rôle actuel : <span className="font-bold">{currentActor.role}</span>
          </p>
          <Navigate to="/dashboard" replace />
        </div>
      </div>
    );
  }

  return children;
};

export default RoleGuard;

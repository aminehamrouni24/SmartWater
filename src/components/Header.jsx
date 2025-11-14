import React from 'react';
import { useNavigate } from 'react-router-dom';
import { removeCurrentActor } from '../utils/localStorage';

const Header = ({ currentActor }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    removeCurrentActor();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-md px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Bonjour, {currentActor?.name || 'Invité'}
          </h2>
          <p className="text-sm text-gray-600">
            Rôle: {currentActor?.role || 'Non défini'}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors font-medium"
        >
          Déconnexion
        </button>
      </div>
    </header>
  );
};

export default Header;

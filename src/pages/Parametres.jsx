import React from 'react';
import { ACTORS_KEY, CURRENT_ACTOR_KEY } from '../utils/localStorage';

const Parametres = () => {
  const handleClearStorage = () => {
    if (window.confirm('Êtes-vous sûr de vouloir réinitialiser toutes les données ? Cette action est irréversible.')) {
      localStorage.removeItem(ACTORS_KEY);
      localStorage.removeItem(CURRENT_ACTOR_KEY);
      alert('Les données ont été réinitialisées. Vous allez être redirigé.');
      window.location.href = '/';
    }
  };

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        Paramètres
      </h3>

      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-bold text-gray-900 mb-4">
            Stockage Local
          </h4>
          <p className="text-gray-600 mb-4">
            Cette application utilise le localStorage de votre navigateur pour persister les données.
            Les clés suivantes sont utilisées:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
            <li>
              <code className="bg-gray-100 px-2 py-1 rounded">{ACTORS_KEY}</code> - Liste des acteurs
            </li>
            <li>
              <code className="bg-gray-100 px-2 py-1 rounded">{CURRENT_ACTOR_KEY}</code> - Acteur actuellement connecté
            </li>
          </ul>
          <button
            onClick={handleClearStorage}
            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Réinitialiser toutes les données
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-bold text-gray-900 mb-4">
            À propos
          </h4>
          <p className="text-gray-600 mb-2">
            SmartWater - Gestion intelligente de l'eau
          </p>
          <p className="text-sm text-gray-500">
            Version 1.0.0 - Prototype fonctionnel
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Cette application est une démonstration front-end utilisant React, JavaScript et Tailwind CSS.
            Aucune connexion serveur n'est requise.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-lg font-bold text-gray-900 mb-4">
            Technologies
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="font-bold text-blue-900">React</p>
              <p className="text-sm text-blue-600">v18.3</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="font-bold text-blue-900">React Router</p>
              <p className="text-sm text-blue-600">v6</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="font-bold text-blue-900">Tailwind CSS</p>
              <p className="text-sm text-blue-600">v4</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Parametres;

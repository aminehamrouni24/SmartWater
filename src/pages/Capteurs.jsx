import React from 'react';
import { sensorData } from '../utils/mockData';

const Capteurs = () => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'actif': return 'bg-green-100 text-green-800';
      case 'alerte': return 'bg-red-100 text-red-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'actif': return '✓';
      case 'alerte': return '⚠';
      case 'maintenance': return '🔧';
      default: return '○';
    }
  };

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        Capteurs
      </h3>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sensorData.map((sensor) => (
            <div
              key={sensor.id}
              className="border border-gray-200 rounded-lg p-5 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="text-lg font-bold text-gray-900">
                    {sensor.id}
                  </h4>
                  <p className="text-sm text-gray-600">{sensor.zone}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(sensor.status)}`}>
                  {getStatusIcon(sensor.status)} {sensor.status}
                </span>
              </div>
              <div className="text-sm text-gray-500">
                Dernière mise à jour: {sensor.lastUpdate}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Capteurs;

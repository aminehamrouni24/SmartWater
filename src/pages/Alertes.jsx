import React from 'react';
import { alerts } from '../utils/mockData';

const Alertes = () => {
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'border-red-500 bg-red-50';
      case 'medium': return 'border-yellow-500 bg-yellow-50';
      case 'low': return 'border-blue-500 bg-blue-50';
      default: return 'border-gray-500 bg-gray-50';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active': return 'bg-red-600 text-white';
      case 'resolved': return 'bg-green-600 text-white';
      case 'planned': return 'bg-blue-600 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        Alertes
      </h3>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${getSeverityColor(alert.severity)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(alert.status)}`}>
                    {alert.status === 'active' ? 'Active' : alert.status === 'resolved' ? 'Résolue' : 'Planifiée'}
                  </span>
                  <span className="text-sm font-medium text-gray-500">
                    {alert.type === 'fuite' ? '💧 Fuite' : alert.type === 'surconsommation' ? '📊 Surconsommation' : '🔧 Maintenance'}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  {alert.message}
                </h4>
                <p className="text-sm text-gray-600">
                  {alert.timestamp}
                </p>
              </div>
              <div className="ml-4">
                {alert.status === 'active' && (
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                    Traiter
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Alertes;

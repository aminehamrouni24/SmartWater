import React from 'react';
import Card from './Card';
import { agriculteurMetrics, agricultureZones, alerts } from '../utils/mockData';

const AgriculteurDashboard = () => {
  const myAlerts = alerts.filter(a => a.assignedTo === 'Agriculteur' && a.status === 'active');

  const getStatusColor = (status) => {
    switch (status) {
      case 'optimal': return 'bg-green-100 text-green-800';
      case 'attention': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getIrrigationColor = (irrigation) => {
    switch (irrigation) {
      case 'active': return 'text-blue-600';
      case 'programmée': return 'text-yellow-600';
      case 'inactive': return 'text-gray-400';
      default: return 'text-gray-600';
    }
  };

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        Dashboard Agriculteur
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card
          title="Irrigation aujourd'hui"
          value={agriculteurMetrics.irrigationToday}
          icon="💧"
          description="Eau utilisée"
          className="border-l-4 border-blue-500"
        />
        <Card
          title="Humidité du sol"
          value={agriculteurMetrics.soilHumidity}
          icon="🌡️"
          description="Moyenne des secteurs"
        />
        <Card
          title="Secteurs actifs"
          value={agriculteurMetrics.activeSectors}
          icon="🌾"
          description="En irrigation"
        />
        <Card
          title="Économies d'eau"
          value={agriculteurMetrics.waterSavings}
          icon="📊"
          description="Ce mois"
          className="border-l-4 border-green-500"
        />
        <Card
          title="Prochaine irrigation"
          value={agriculteurMetrics.nextIrrigation}
          icon="⏰"
          description="Secteur programmé"
        />
        <Card
          title="Santé des cultures"
          value={agriculteurMetrics.cropHealth}
          icon="✅"
          description="État général"
          className="border-l-4 border-green-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-2">🌾</span>
            Mes Secteurs Agricoles
          </h4>
          <div className="space-y-3">
            {agricultureZones.map((zone) => (
              <div
                key={zone.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h5 className="font-bold text-gray-900">{zone.name}</h5>
                    <p className="text-sm text-gray-600">Culture: {zone.crop}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(zone.status)}`}>
                    {zone.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Humidité:</span>
                    <span className="font-bold ml-2">{zone.humidity}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Irrigation:</span>
                    <span className={`font-bold ml-2 ${getIrrigationColor(zone.irrigation)}`}>
                      {zone.irrigation}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-2">🚨</span>
            Mes Alertes
          </h4>
          {myAlerts.length > 0 ? (
            <div className="space-y-3">
              {myAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="p-4 rounded-lg bg-yellow-50 border-l-4 border-yellow-500"
                >
                  <p className="font-medium text-gray-900">{alert.message}</p>
                  <p className="text-sm text-gray-600 mt-1">{alert.timestamp}</p>
                  <button className="mt-2 text-sm text-blue-600 hover:text-blue-800 font-medium">
                    Voir détails →
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p className="text-4xl mb-2">✓</p>
              <p>Aucune alerte active</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg shadow-md p-6">
        <h4 className="text-xl font-bold text-gray-900 mb-3">
          Recommandations
        </h4>
        <div className="space-y-2">
          <div className="flex items-start">
            <span className="text-green-600 mr-2">✓</span>
            <p className="text-gray-700">Le Secteur A2 nécessite une attention - humidité en baisse</p>
          </div>
          <div className="flex items-start">
            <span className="text-green-600 mr-2">✓</span>
            <p className="text-gray-700">Économie de 15% d'eau grâce à l'irrigation intelligente</p>
          </div>
          <div className="flex items-start">
            <span className="text-green-600 mr-2">✓</span>
            <p className="text-gray-700">Prochaine irrigation optimale à 14:30</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgriculteurDashboard;

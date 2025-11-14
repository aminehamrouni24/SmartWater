import React from 'react';
import Card from './Card';
import { technicienMetrics, maintenanceTasks, alerts, sensorData } from '../utils/mockData';

const TechnicienDashboard = () => {
  const myAlerts = alerts.filter(a => a.assignedTo === 'Technicien' && a.status === 'active');

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-500';
      case 'normal': return 'bg-yellow-100 text-yellow-800 border-yellow-500';
      case 'faible': return 'bg-blue-100 text-blue-800 border-blue-500';
      default: return 'bg-gray-100 text-gray-800 border-gray-500';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'en cours': return '🔧';
      case 'planifié': return '📅';
      case "aujourd'hui": return '⚡';
      default: return '📋';
    }
  };

  const problemSensors = sensorData.filter(s => s.status !== 'actif');

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        Dashboard Technicien
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card
          title="Capteurs actifs"
          value={technicienMetrics.sensorsActive}
          icon="📡"
          description="Fonctionnent correctement"
          className="border-l-4 border-green-500"
        />
        <Card
          title="En maintenance"
          value={technicienMetrics.sensorsInMaintenance}
          icon="🔧"
          description="Capteurs à réparer"
          className="border-l-4 border-yellow-500"
        />
        <Card
          title="Fuites détectées"
          value={technicienMetrics.leaksDetected}
          icon="🚨"
          description="À traiter"
          className="border-l-4 border-red-500"
        />
        <Card
          title="Interventions aujourd'hui"
          value={technicienMetrics.interventionsToday}
          icon="✓"
          description="Tâches complétées"
        />
        <Card
          title="Efficacité réseau"
          value={technicienMetrics.networkEfficiency}
          icon="📊"
          description="Performance globale"
          className="border-l-4 border-blue-500"
        />
        <Card
          title="Tâches urgentes"
          value={technicienMetrics.urgentTasks}
          icon="⚠️"
          description="Nécessitent attention"
          className="border-l-4 border-red-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-2">📋</span>
            Tâches de maintenance
          </h4>
          <div className="space-y-3">
            {maintenanceTasks.map((task) => (
              <div
                key={task.id}
                className={`border-l-4 rounded-lg p-4 ${getPriorityColor(task.priority)} hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center mb-1">
                      <span className="text-xl mr-2">{getStatusIcon(task.status)}</span>
                      <h5 className="font-bold text-gray-900">{task.task}</h5>
                    </div>
                    <p className="text-sm text-gray-600">Zone: {task.zone}</p>
                  </div>
                  <span className="text-xs px-2 py-1 bg-white rounded font-medium">
                    {task.priority}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Durée estimée: {task.estimatedTime}</span>
                  <span className="font-medium">{task.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-2">⚠️</span>
            Capteurs à surveiller
          </h4>
          {problemSensors.length > 0 ? (
            <div className="space-y-3">
              {problemSensors.map((sensor) => (
                <div
                  key={sensor.id}
                  className="border border-red-200 rounded-lg p-4 bg-red-50"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h5 className="font-bold text-gray-900">{sensor.id}</h5>
                      <p className="text-sm text-gray-600">{sensor.zone}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      sensor.status === 'alerte' ? 'bg-red-600 text-white' : 'bg-yellow-600 text-white'
                    }`}>
                      {sensor.status}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600">
                    Type: {sensor.type} • Dernière mise à jour: {sensor.lastUpdate}
                  </div>
                  <button className="mt-2 text-sm text-blue-600 hover:text-blue-800 font-medium">
                    Planifier intervention →
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <p className="text-4xl mb-2">✓</p>
              <p>Tous les capteurs fonctionnent</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <span className="text-2xl mr-2">🚨</span>
          Alertes techniques
        </h4>
        {myAlerts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myAlerts.map((alert) => (
              <div
                key={alert.id}
                className="p-4 rounded-lg bg-red-50 border-l-4 border-red-500"
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="font-medium text-gray-900 flex-1">{alert.message}</p>
                  <span className="text-2xl ml-2">
                    {alert.type === 'fuite' ? '💧' : '🔧'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{alert.timestamp}</p>
                <button className="w-full bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                  Traiter maintenant
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p className="text-4xl mb-2">✓</p>
            <p>Aucune alerte technique</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TechnicienDashboard;

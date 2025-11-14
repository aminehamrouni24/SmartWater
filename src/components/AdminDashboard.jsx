import React from 'react';
import Card from './Card';
import TableActors from './TableActors';
import { adminMetrics, systemStats, alerts } from '../utils/mockData';
import { getActors, saveActors, setCurrentActor as saveCurrentActor } from '../utils/localStorage';

const AdminDashboard = () => {
  const [actors, setActors] = React.useState([]);
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [newActor, setNewActor] = React.useState({ name: '', role: 'Agriculteur' });

  React.useEffect(() => {
    setActors(getActors());
  }, []);

  const handleDeleteActor = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet acteur ?')) {
      const updatedActors = actors.filter(a => a.id !== id);
      setActors(updatedActors);
      saveActors(updatedActors);
    }
  };

  const handleEditActor = (id, updatedData) => {
    const updatedActors = actors.map(a =>
      a.id === id ? { ...a, ...updatedData } : a
    );
    setActors(updatedActors);
    saveActors(updatedActors);
  };

  const handleSelectActor = (actor) => {
    saveCurrentActor(actor);
    window.location.reload();
  };

  const handleAddActor = (e) => {
    e.preventDefault();
    if (!newActor.name.trim()) {
      alert('Veuillez entrer un nom');
      return;
    }

    const actor = {
      id: actors.length > 0 ? Math.max(...actors.map(a => a.id)) + 1 : 1,
      name: newActor.name,
      role: newActor.role
    };

    const updatedActors = [...actors, actor];
    setActors(updatedActors);
    saveActors(updatedActors);
    setNewActor({ name: '', role: 'Agriculteur' });
    setShowAddForm(false);
  };

  const activeAlerts = alerts.filter(a => a.status === 'active');
  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-yellow-600 bg-yellow-50';
      case 'low': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        Dashboard Administrateur
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card
          title="Utilisateurs totaux"
          value={adminMetrics.totalUsers}
          icon="👥"
          description="Actifs dans le système"
          className="border-l-4 border-blue-500"
        />
        <Card
          title="Zones actives"
          value={adminMetrics.activeZones}
          icon="📍"
          description="Sous surveillance"
        />
        <Card
          title="Consommation mensuelle"
          value={adminMetrics.monthlyConsumption}
          icon="💧"
          description="Total ce mois"
        />
        <Card
          title="Économies réalisées"
          value={adminMetrics.costSavings}
          icon="💰"
          description="Ce mois"
          className="border-l-4 border-green-500"
        />
        <Card
          title="Uptime système"
          value={adminMetrics.systemUptime}
          icon="⚡"
          description="Disponibilité"
          className="border-l-4 border-green-500"
        />
        <Card
          title="Rapports générés"
          value={adminMetrics.reportsGenerated}
          icon="📊"
          description="Ce mois"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-2">📈</span>
            Statistiques du système
          </h4>
          <div className="space-y-4">
            {systemStats.map((stat, index) => (
              <div key={index} className="border-b border-gray-200 pb-3 last:border-0">
                <div className="flex items-start justify-between mb-1">
                  <span className="text-gray-700 font-medium">{stat.category}</span>
                  <span className={`text-sm px-2 py-1 rounded ${
                    stat.trend.startsWith('+') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {stat.trend}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
                  <span className="text-sm text-gray-500">{stat.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="text-2xl mr-2">🚨</span>
            Vue d'ensemble des alertes
          </h4>
          <div className="space-y-3">
            {activeAlerts.slice(0, 3).map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-lg ${getSeverityColor(alert.severity)}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium">{alert.message}</p>
                    <p className="text-sm mt-1 opacity-75">
                      Assigné à: {alert.assignedTo} • {alert.timestamp}
                    </p>
                  </div>
                  <span className="text-xl ml-3">
                    {alert.type === 'fuite' ? '💧' : alert.type === 'surconsommation' ? '📊' : '🔧'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-blue-600 hover:text-blue-800 font-medium text-sm">
            Voir toutes les alertes →
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-xl font-bold text-gray-900 flex items-center">
            <span className="text-2xl mr-2">👥</span>
            Gestion des utilisateurs
          </h4>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {showAddForm ? 'Annuler' : '+ Ajouter un utilisateur'}
          </button>
        </div>

        {showAddForm && (
          <form onSubmit={handleAddActor} className="mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom
                </label>
                <input
                  type="text"
                  value={newActor.name}
                  onChange={(e) => setNewActor({ ...newActor, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                  placeholder="Nom de l'utilisateur"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Rôle
                </label>
                <select
                  value={newActor.role}
                  onChange={(e) => setNewActor({ ...newActor, role: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="Agriculteur">Agriculteur</option>
                  <option value="Technicien">Technicien</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </form>
        )}

        <TableActors
          actors={actors}
          onDelete={handleDeleteActor}
          onEdit={handleEditActor}
          onSelect={handleSelectActor}
        />
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg shadow-md p-6">
        <h4 className="text-xl font-bold text-gray-900 mb-3">
          Résumé exécutif
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start">
            <span className="text-green-600 text-xl mr-2">✓</span>
            <p className="text-gray-700">Système opérationnel à 99.8% - Performance excellente</p>
          </div>
          <div className="flex items-start">
            <span className="text-green-600 text-xl mr-2">✓</span>
            <p className="text-gray-700">Économies de coûts de €12,450 ce mois</p>
          </div>
          <div className="flex items-start">
            <span className="text-yellow-600 text-xl mr-2">⚠</span>
            <p className="text-gray-700">3 alertes actives nécessitent attention</p>
          </div>
          <div className="flex items-start">
            <span className="text-green-600 text-xl mr-2">✓</span>
            <p className="text-gray-700">45 utilisateurs actifs - Croissance de 5%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

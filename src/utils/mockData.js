// Mock data for SmartWater dashboard

export const metrics = {
  totalConsumption: '12,450 m³',
  leaksDetected: 3,
  riskZones: 2,
  averageHumidity: '68%'
};

// Métriques spécifiques pour Agriculteur
export const agriculteurMetrics = {
  irrigationToday: '850 m³',
  soilHumidity: '72%',
  activeSectors: 8,
  waterSavings: '15%',
  nextIrrigation: '14:30',
  cropHealth: 'Excellent'
};

// Métriques spécifiques pour Technicien
export const technicienMetrics = {
  sensorsActive: 12,
  sensorsInMaintenance: 2,
  leaksDetected: 3,
  interventionsToday: 5,
  networkEfficiency: '94%',
  urgentTasks: 2
};

// Métriques spécifiques pour Admin
export const adminMetrics = {
  totalUsers: 45,
  activeZones: 12,
  monthlyConsumption: '124,500 m³',
  costSavings: '€12,450',
  systemUptime: '99.8%',
  reportsGenerated: 23
};

export const alerts = [
  {
    id: 1,
    type: 'fuite',
    severity: 'high',
    message: 'Fuite détectée dans la zone Nord - Secteur A3',
    timestamp: '2025-11-14 10:30',
    status: 'active',
    assignedTo: 'Technicien'
  },
  {
    id: 2,
    type: 'surconsommation',
    severity: 'medium',
    message: 'Surconsommation détectée dans la zone Est',
    timestamp: '2025-11-14 09:15',
    status: 'active',
    assignedTo: 'Agriculteur'
  },
  {
    id: 3,
    type: 'maintenance',
    severity: 'low',
    message: 'Maintenance programmée pour le capteur C12',
    timestamp: '2025-11-14 08:00',
    status: 'planned',
    assignedTo: 'Technicien'
  },
  {
    id: 4,
    type: 'fuite',
    severity: 'high',
    message: 'Fuite majeure détectée - Zone agricole B5',
    timestamp: '2025-11-13 23:45',
    status: 'resolved',
    assignedTo: 'Technicien'
  },
  {
    id: 5,
    type: 'irrigation',
    severity: 'low',
    message: 'Irrigation automatique démarrée - Secteur C2',
    timestamp: '2025-11-14 06:00',
    status: 'active',
    assignedTo: 'Agriculteur'
  }
];

export const consumptionTrends = [
  { month: 'Juin', value: 11200 },
  { month: 'Juillet', value: 12800 },
  { month: 'Août', value: 13500 },
  { month: 'Septembre', value: 12100 },
  { month: 'Octobre', value: 11800 },
  { month: 'Novembre', value: 12450 }
];

export const sensorData = [
  { id: 'C001', zone: 'Zone Nord', status: 'actif', lastUpdate: '2025-11-14 11:30', type: 'humidité' },
  { id: 'C002', zone: 'Zone Sud', status: 'actif', lastUpdate: '2025-11-14 11:28', type: 'débit' },
  { id: 'C003', zone: 'Zone Est', status: 'alerte', lastUpdate: '2025-11-14 11:25', type: 'pression' },
  { id: 'C004', zone: 'Zone Ouest', status: 'actif', lastUpdate: '2025-11-14 11:32', type: 'humidité' },
  { id: 'C005', zone: 'Zone Centrale', status: 'maintenance', lastUpdate: '2025-11-13 18:00', type: 'débit' }
];

// Données spécifiques pour Agriculteur
export const agricultureZones = [
  { id: 1, name: 'Secteur A1', crop: 'Tomates', humidity: '75%', status: 'optimal', irrigation: 'active' },
  { id: 2, name: 'Secteur A2', crop: 'Maïs', humidity: '68%', status: 'attention', irrigation: 'programmée' },
  { id: 3, name: 'Secteur B1', crop: 'Blé', humidity: '82%', status: 'optimal', irrigation: 'inactive' },
  { id: 4, name: 'Secteur C2', crop: 'Légumes', humidity: '71%', status: 'optimal', irrigation: 'active' }
];

// Données spécifiques pour Technicien
export const maintenanceTasks = [
  { id: 1, task: 'Réparation fuite A3', priority: 'urgent', zone: 'Nord', estimatedTime: '2h', status: 'en cours' },
  { id: 2, task: 'Remplacement capteur C12', priority: 'normal', zone: 'Centrale', estimatedTime: '1h', status: 'planifié' },
  { id: 3, task: 'Calibration capteurs Zone Est', priority: 'faible', zone: 'Est', estimatedTime: '30min', status: 'planifié' },
  { id: 4, task: 'Inspection réseau Sud', priority: 'normal', zone: 'Sud', estimatedTime: '1h30', status: 'aujourd\'hui' }
];

// Données spécifiques pour Admin
export const systemStats = [
  { category: 'Utilisateurs actifs', value: 45, trend: '+5%', period: 'ce mois' },
  { category: 'Zones gérées', value: 12, trend: '+2', period: 'nouvelles' },
  { category: 'Économies d\'eau', value: '18%', trend: '+3%', period: 'vs mois dernier' },
  { category: 'Interventions', value: 87, trend: '-12%', period: 'ce mois' }
];

export const generateMockAlerts = () => {
  const types = ['fuite', 'surconsommation', 'maintenance', 'pression'];
  const zones = ['Nord', 'Sud', 'Est', 'Ouest', 'Centre'];
  const severities = ['high', 'medium', 'low'];

  return {
    id: Date.now(),
    type: types[Math.floor(Math.random() * types.length)],
    severity: severities[Math.floor(Math.random() * severities.length)],
    message: `Alerte générée - Zone ${zones[Math.floor(Math.random() * zones.length)]}`,
    timestamp: new Date().toLocaleString('fr-FR'),
    status: 'active',
    assignedTo: Math.random() > 0.5 ? 'Technicien' : 'Agriculteur'
  };
};

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../components/Modal';
import Footer from '../components/Footer';
import { getActors, saveActors, setCurrentActor } from '../utils/localStorage';

const LandingPage = () => {
  const navigate = useNavigate();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: 'Agriculteur'
  });

  const handleLogin = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert('Veuillez entrer un nom');
      return;
    }

    const actors = getActors();
    const newActor = {
      id: actors.length > 0 ? Math.max(...actors.map(a => a.id)) + 1 : 1,
      name: formData.name,
      role: formData.role
    };

    saveActors([...actors, newActor]);
    setCurrentActor(newActor);
    navigate('/dashboard');
  };

  const features = [
    {
      title: 'Surveillance en temps réel',
      icon: '📡',
      description: 'Suivez votre consommation d\'eau et l\'état de vos capteurs 24/7 avec des données actualisées en direct.'
    },
    {
      title: 'Détection intelligente',
      icon: '🚨',
      description: 'Identifiez instantanément les fuites et anomalies grâce à nos algorithmes d\'intelligence artificielle.'
    },
    {
      title: 'Optimisation agricole',
      icon: '🌾',
      description: 'Gérez l\'irrigation de vos cultures avec précision basée sur l\'humidité du sol et les prévisions météo.'
    },
    {
      title: 'Alertes automatiques',
      icon: '📬',
      description: 'Recevez des notifications instantanées pour toute situation nécessitant votre attention immédiate.'
    },
    {
      title: 'Économies garanties',
      icon: '💰',
      description: 'Réduisez votre consommation d\'eau jusqu\'à 40% et diminuez vos coûts de maintenance.'
    },
    {
      title: 'Rapports détaillés',
      icon: '📊',
      description: 'Générez des rapports complets et personnalisés pour analyser vos performances et tendances.'
    }
  ];

  const stats = [
    { value: '40%', label: 'Économie d\'eau moyenne' },
    { value: '24/7', label: 'Surveillance continue' },
    { value: '500+', label: 'Utilisateurs actifs' },
    { value: '99.8%', label: 'Disponibilité système' }
  ];

  const useCases = [
    {
      title: 'Agriculture intelligente',
      icon: '🌾',
      description: 'Optimisez l\'irrigation, surveillez l\'humidité du sol et améliorez les rendements de vos cultures.',
      benefits: ['Irrigation automatique', 'Économie d\'eau jusqu\'à 40%', 'Santé des cultures optimale']
    },
    {
      title: 'Gestion municipale',
      icon: '🏛️',
      description: 'Surveillez le réseau d\'eau urbain, détectez les fuites et gérez efficacement les ressources.',
      benefits: ['Détection rapide des fuites', 'Réduction du gaspillage', 'Maintenance préventive']
    },
    {
      title: 'Maintenance technique',
      icon: '🔧',
      description: 'Gérez les interventions, suivez les capteurs et optimisez les opérations de maintenance.',
      benefits: ['Planification optimisée', 'Suivi des capteurs', 'Interventions rapides']
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50 transition-all">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-2 rounded-lg">
              <span className="text-2xl">💧</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                SmartWater
              </h1>
              <p className="text-xs text-gray-600">Gestion intelligente de l'eau</p>
            </div>
          </div>
          <button
            onClick={() => setShowLoginModal(true)}
            className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-2.5 rounded-lg transition-all font-medium shadow-md hover:shadow-lg"
          >
            Se connecter
          </button>
        </div>
      </header>

      <main className="flex-1 mt-16">
        <section className="relative bg-gradient-to-br from-blue-50 via-cyan-50 to-white py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
          </div>

          <div className="container mx-auto px-4 py-16 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-block mb-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                Solution IoT de gestion hydrique
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                L'intelligence artificielle au service de
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> l'eau</span>
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-3xl mx-auto">
                SmartWater révolutionne la gestion de l'eau avec des capteurs IoT avancés,
                une détection intelligente des fuites et une optimisation automatique de l'irrigation.
                Économisez jusqu'à 40% d'eau tout en protégeant l'environnement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 rounded-lg text-lg font-medium transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Commencer gratuitement
                </button>
                <button
                  onClick={() => {
                    const pricingSection = document.getElementById('pricing');
                    pricingSection?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-white hover:bg-gray-50 text-gray-800 border-2 border-gray-300 px-8 py-4 rounded-lg text-lg font-medium transition-all shadow-md hover:shadow-lg"
                >
                  Voir les tarifs
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center bg-white rounded-xl p-6 shadow-md">
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Fonctionnalités puissantes
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tout ce dont vous avez besoin pour une gestion optimale de vos ressources en eau
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all border border-gray-100 hover:border-blue-200 group"
              >
                <div className="text-5xl mb-5 transform group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section id="demo" className="bg-gradient-to-br from-gray-50 to-blue-50 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-bold text-gray-900 mb-4">
                Solutions adaptées à vos besoins
              </h3>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Que vous soyez agriculteur, gestionnaire municipal ou technicien, SmartWater s'adapte à vous
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {useCases.map((useCase, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all"
                >
                  <div className="text-6xl mb-6 text-center">{useCase.icon}</div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                    {useCase.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed mb-6 text-center">
                    {useCase.description}
                  </p>
                  <ul className="space-y-3">
                    {useCase.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start">
                        <span className="text-green-500 mr-2 mt-1">✓</span>
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="container mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <div className="inline-block mb-4 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              Tarification transparente
            </div>
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Choisissez le pack qui vous convient
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Des offres adaptées à chaque exploitation agricole, sans frais cachés
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-200 hover:border-blue-300 transition-all">
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Starter</h4>
                <p className="text-gray-600 mb-4">Pour petites exploitations</p>
                <div className="flex items-end justify-center gap-2">
                  <span className="text-5xl font-bold text-gray-900">299</span>
                  <span className="text-2xl text-gray-600 mb-2">DT</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">par mois</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Jusqu'à 5 capteurs IoT</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Surveillance en temps réel</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Alertes par SMS</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Dashboard basique</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Support email</span>
                </li>
              </ul>
              <button
                onClick={() => setShowLoginModal(true)}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-900 px-6 py-3 rounded-lg font-semibold transition-all"
              >
                Commencer
              </button>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl shadow-2xl p-8 border-2 border-blue-500 relative transform scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                  Le plus populaire
                </span>
              </div>
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold text-white mb-2">Pro</h4>
                <p className="text-blue-100 mb-4">Pour exploitations moyennes</p>
                <div className="flex items-end justify-center gap-2">
                  <span className="text-5xl font-bold text-white">599</span>
                  <span className="text-2xl text-blue-100 mb-2">DT</span>
                </div>
                <p className="text-sm text-blue-200 mt-2">par mois</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-3 mt-1">✓</span>
                  <span className="text-white">Jusqu'à 15 capteurs IoT</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-3 mt-1">✓</span>
                  <span className="text-white">Surveillance temps réel avancée</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-3 mt-1">✓</span>
                  <span className="text-white">Alertes SMS + Email</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-3 mt-1">✓</span>
                  <span className="text-white">Dashboard complet + Analytics</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-3 mt-1">✓</span>
                  <span className="text-white">Détection automatique fuites</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-3 mt-1">✓</span>
                  <span className="text-white">Support prioritaire 24/7</span>
                </li>
                <li className="flex items-start">
                  <span className="text-yellow-300 mr-3 mt-1">✓</span>
                  <span className="text-white">Rapports mensuels détaillés</span>
                </li>
              </ul>
              <button
                onClick={() => setShowLoginModal(true)}
                className="w-full bg-white hover:bg-gray-100 text-blue-600 px-6 py-3 rounded-lg font-bold transition-all shadow-lg"
              >
                Commencer
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-gray-200 hover:border-blue-300 transition-all">
              <div className="text-center mb-6">
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Enterprise</h4>
                <p className="text-gray-600 mb-4">Pour grandes exploitations</p>
                <div className="flex items-end justify-center gap-2">
                  <span className="text-5xl font-bold text-gray-900">1299</span>
                  <span className="text-2xl text-gray-600 mb-2">DT</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">par mois</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Capteurs IoT illimités</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Toutes les fonctionnalités Pro</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">IA prédictive avancée</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">API personnalisée</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Gestionnaire de compte dédié</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Formation sur site</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">Intégration ERP</span>
                </li>
              </ul>
              <button
                onClick={() => setShowLoginModal(true)}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-3 rounded-lg font-semibold transition-all"
              >
                Nous contacter
              </button>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              Toutes nos offres incluent : Installation initiale gratuite • Maintenance préventive • Mises à jour automatiques
            </p>
            <p className="text-sm text-gray-500">
              TVA non incluse • Engagement minimum 12 mois • Garantie satisfait ou remboursé 30 jours
            </p>
          </div>
        </section>

        <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-bold text-gray-900 mb-4">
                Pourquoi choisir SmartWater ?
              </h3>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Rejoignez des centaines d'agriculteurs tunisiens qui font confiance à notre technologie
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              <div className="bg-white rounded-xl p-6 shadow-md text-center">
                <div className="text-4xl mb-3">🏆</div>
                <h4 className="font-bold text-gray-900 mb-2">Leader en Tunisie</h4>
                <p className="text-sm text-gray-600">Plus de 500+ exploitations équipées</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md text-center">
                <div className="text-4xl mb-3">💧</div>
                <h4 className="font-bold text-gray-900 mb-2">40% d'économies</h4>
                <p className="text-sm text-gray-600">Réduction moyenne de la consommation</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md text-center">
                <div className="text-4xl mb-3">⚡</div>
                <h4 className="font-bold text-gray-900 mb-2">Installation rapide</h4>
                <p className="text-sm text-gray-600">Opérationnel en moins de 48h</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md text-center">
                <div className="text-4xl mb-3">🛡️</div>
                <h4 className="font-bold text-gray-900 mb-2">Support local</h4>
                <p className="text-sm text-gray-600">Équipe technique basée en Tunisie</p>
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-12 md:p-16 text-white shadow-2xl">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-4xl font-bold mb-4">
                Prêt à transformer votre gestion de l'eau ?
              </h3>
              <p className="text-xl text-blue-100 mb-8">
                Rejoignez plus de 500 utilisateurs qui économisent de l'eau et réduisent leurs coûts avec SmartWater
              </p>
              <button
                onClick={() => setShowLoginModal(true)}
                className="bg-white hover:bg-gray-100 text-blue-600 px-10 py-4 rounded-lg text-lg font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Commencer maintenant
              </button>
              <p className="text-sm text-blue-100 mt-4">
                Installation gratuite • Support 24/7 • Sans engagement
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <Modal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        title="Se connecter à SmartWater"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl -z-10"></div>
          <form onSubmit={handleLogin} className="space-y-5 p-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Nom complet
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Entrez votre nom"
                required
              />
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-semibold text-gray-700 mb-2">
                Sélectionnez votre rôle
              </label>
              <select
                id="role"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="Agriculteur">🌾 Agriculteur</option>
                <option value="Technicien">🔧 Technicien</option>
                <option value="Admin">👨‍💼 Administrateur</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Accéder au dashboard
            </button>
          </form>
        </div>
      </Modal>
    </div>
  );
};

export default LandingPage;

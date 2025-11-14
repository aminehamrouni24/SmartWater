import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const navItems = [
    { to: '/dashboard', label: 'Vue Générale', icon: '📊' },
    { to: '/dashboard/capteurs', label: 'Capteurs', icon: '📡' },
    { to: '/dashboard/alertes', label: 'Alertes', icon: '🚨' },
    { to: '/dashboard/acteurs', label: 'Acteurs', icon: '👥' },
    { to: '/dashboard/parametres', label: 'Paramètres', icon: '⚙️' }
  ];

  return (
    <aside className="bg-blue-900 text-white w-64 min-h-screen p-4 flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">SmartWater</h1>
        <p className="text-blue-200 text-sm">Dashboard</p>
      </div>

      <nav className="flex-1">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/dashboard'}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-700 text-white'
                      : 'text-blue-100 hover:bg-blue-800'
                  }`
                }
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto pt-4 border-t border-blue-700">
        <NavLink
          to="/"
          className="flex items-center space-x-3 px-4 py-3 rounded-lg text-blue-100 hover:bg-blue-800 transition-colors"
        >
          <span className="text-xl">🏠</span>
          <span>Voir Landing</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;

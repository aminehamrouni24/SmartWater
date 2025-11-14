import React, { useState, useEffect } from 'react';
import TableActors from '../components/TableActors';
import { getActors, saveActors, setCurrentActor as saveCurrentActor } from '../utils/localStorage';

const Acteurs = () => {
  const [actors, setActors] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newActor, setNewActor] = useState({ name: '', role: 'Agriculteur' });

  useEffect(() => {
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

  return (
    <div>
      <h3 className="text-2xl font-bold text-gray-900 mb-6">
        Gestion des Acteurs
      </h3>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            Total: {actors.length} acteur{actors.length > 1 ? 's' : ''}
          </p>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {showAddForm ? 'Annuler' : '+ Ajouter un acteur'}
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
                  placeholder="Nom de l'acteur"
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
    </div>
  );
};

export default Acteurs;

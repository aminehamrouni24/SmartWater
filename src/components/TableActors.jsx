import React, { useState } from 'react';

const TableActors = ({ actors, onDelete, onEdit, onSelect }) => {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', role: '' });

  const handleEditClick = (actor) => {
    setEditingId(actor.id);
    setEditForm({ name: actor.name, role: actor.role });
  };

  const handleSaveEdit = (id) => {
    onEdit(id, editForm);
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm({ name: '', role: '' });
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded-lg">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Nom
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Rôle
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {actors.map((actor) => (
            <tr key={actor.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {actor.id}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {editingId === actor.id ? (
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="border border-gray-300 rounded px-2 py-1 w-full"
                  />
                ) : (
                  <span className="text-sm text-gray-900">{actor.name}</span>
                )}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                {editingId === actor.id ? (
                  <select
                    value={editForm.role}
                    onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                    className="border border-gray-300 rounded px-2 py-1 w-full"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Technicien">Technicien</option>
                    <option value="Agriculteur">Agriculteur</option>
                  </select>
                ) : (
                  <span className="text-sm text-gray-900">{actor.role}</span>
                )}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                {editingId === actor.id ? (
                  <>
                    <button
                      onClick={() => handleSaveEdit(actor.id)}
                      className="text-green-600 hover:text-green-900"
                    >
                      ✓ Sauver
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      ✗ Annuler
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => onSelect(actor)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      Sélectionner
                    </button>
                    <button
                      onClick={() => handleEditClick(actor)}
                      className="text-yellow-600 hover:text-yellow-900"
                    >
                      Éditer
                    </button>
                    <button
                      onClick={() => onDelete(actor.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Supprimer
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableActors;

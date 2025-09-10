import React from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">📊 Tableau de bord Admin</h1>
      <p className="mt-2 text-gray-600">
        Bienvenue Admin, ici vous pouvez gérer les produits, catégories, utilisateurs et consulter les ventes.
      </p>
      <button
        onClick={logout}
        className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
      >
        Déconnexion
      </button>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";

export default function CashierDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">💼 Tableau de bord - Caissier</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Lien vers la liste des commandes */}
        <Link
          to="/cashier/orders"
          className="bg-blue-500 hover:bg-blue-600 text-white p-6 rounded shadow text-center transition"
        >
          📦 Gérer les commandes
        </Link>

        {/* Lien vers la création d’une nouvelle commande */}
        <Link
          to="/cashier/new-order"
          className="bg-green-500 hover:bg-green-600 text-white p-6 rounded shadow text-center transition"
        >
          ➕ Nouvelle commande
        </Link>

        {/* Lien vers l’historique des paiements */}
        <Link
          to="/cashier/payments"
          className="bg-purple-500 hover:bg-purple-600 text-white p-6 rounded shadow text-center transition"
        >
          💰 Historique des paiements
        </Link>
      </div>
    </div>
  );
}

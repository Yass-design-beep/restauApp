import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">
        <Link to="/" className="hover:text-gray-300">🍽️ RestoApp</Link>
      </h1>

      {/* Liens selon rôle */}
      <nav className="space-x-4">
        {role === "admin" && (
          <>
            <Link to="/admin" className="hover:text-gray-300">Dashboard</Link>
            <Link to="/admin/categories" className="hover:text-gray-300">Catégories</Link>
            <Link to="/admin/products" className="hover:text-gray-300">Produits</Link>
          </>
        )}

        {role === "cashier" && (
          <>
            <Link to="/cashier" className="hover:text-gray-300">Dashboard</Link>
            <Link to="/cashier/orders" className="hover:text-gray-300">Commandes</Link>
            <Link to="/cashier/payments" className="hover:text-gray-300">Paiements</Link>
          </>
        )}

        {role === "cook" && (
          <Link to="/kitchen" className="hover:text-gray-300">Cuisine</Link>
        )}

        <Link to="/profile" className="hover:text-gray-300">Profil</Link>
        <button
          onClick={logout}
          className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 ml-2"
        >
          Déconnexion
        </button>
      </nav>
    </header>
  );
}

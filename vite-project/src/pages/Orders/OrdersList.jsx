import React, { useEffect, useState } from "react";
import { getOrders, deleteOrder } from "../../api/orders";
import { useNavigate } from "react-router-dom";

export default function OrdersList() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Traductions des statuts
  const statusLabels = {
    pending: "En attente",
    preparing: "En préparation",
    ready: "Prête",
    served: "Servie",
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await getOrders();
      setOrders(data);
    } catch (error) {
      console.error("Erreur lors de la récupération des commandes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cette commande ?")) {
      try {
        await deleteOrder(id);
        setOrders(orders.filter((order) => order.id !== id));
      } catch (error) {
        console.error("Erreur lors de la suppression:", error);
      }
    }
  };

  if (loading) return <p className="text-center py-6">Chargement...</p>;

  return (
    <div className="p-6">
      {/* ✅ Titre + bouton nouvelle commande */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">📦 Gestion des Commandes</h1>
        <button
          onClick={() => navigate("/cashier/orders/new")}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          ➕ Nouvelle commande
        </button>
      </div>

      <table className="min-w-full border border-gray-300 bg-white shadow-md rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="py-2 px-4 border">ID</th>
            <th className="py-2 px-4 border">Table</th>
            <th className="py-2 px-4 border">Statut</th>
            <th className="py-2 px-4 border">Total</th>
            <th className="py-2 px-4 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.length > 0 ? (
            orders.map((order) => (
              <tr key={order.id} className="text-center hover:bg-gray-50">
                <td className="py-2 px-4 border">{order.id}</td>
                <td className="py-2 px-4 border">{order.table_id}</td>
                <td className="py-2 px-4 border">
                  <span
                    className={`px-2 py-1 rounded text-white ${
                      order.status === "pending"
                        ? "bg-yellow-500"
                        : order.status === "preparing"
                        ? "bg-orange-500"
                        : order.status === "ready"
                        ? "bg-green-500"
                        : "bg-gray-600"
                    }`}
                  >
                    {statusLabels[order.status] || order.status}
                  </span>
                </td>
                <td className="py-2 px-4 border">{order.total} FCFA</td>
                <td className="py-2 px-4 border flex justify-center gap-2">
                  {/* Voir détails */}
                  <button
                    onClick={() => navigate(`/cashier/orders/${order.id}`)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Voir
                  </button>

                  {/* Supprimer uniquement si commande en attente */}
                  {order.status === "pending" && (
                    <button
                      onClick={() => handleDelete(order.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      Supprimer
                    </button>
                  )}

                  {/* Encaisser si commande prête */}
                  {order.status === "ready" && (
                    <button
                      onClick={() => navigate(`/cashier/orders/${order.id}`)}
                      className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1 rounded"
                    >
                      💰 Encaisser
                    </button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="py-4 text-center text-gray-500">
                Aucune commande trouvée.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

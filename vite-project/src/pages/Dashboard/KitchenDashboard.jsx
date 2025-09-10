import React, { useEffect, useState } from "react";
import { getOrders, updateOrder } from "../../api/orders";

export default function KitchenDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const statusLabels = {
    pending: "En attente",
    preparing: "En préparation",
    ready: "Prête",
    served: "Servie",
  };

  const statusColors = {
    pending: "bg-red-100 border-red-400",
    preparing: "bg-yellow-100 border-yellow-400",
    ready: "bg-green-100 border-green-400",
    served: "bg-blue-100 border-blue-400",
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const data = await getOrders();
      const kitchenOrders = data.filter(
        (o) => o.status === "pending" || o.status === "preparing"
      );
      setOrders(kitchenOrders);
    } catch (error) {
      console.error("Erreur lors de la récupération des commandes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateOrder(id, { status: newStatus });
      fetchOrders();
    } catch (error) {
      console.error("Erreur lors de la mise à jour:", error);
    }
  };

  if (loading) return <p className="text-center py-6">Chargement...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Tableau de bord Cuisine</h1>

      {orders.length === 0 ? (
        <p>Aucune commande en attente.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className={`p-4 shadow rounded border ${statusColors[order.status]}`}
            >
              <h2 className="text-lg font-semibold mb-2">
                Commande #{order.id} — {statusLabels[order.status]}
              </h2>
              <p><strong>Table :</strong> {order.table_id}</p>
              <p><strong>Total :</strong> {order.total} FCFA</p>

              <h3 className="mt-3 font-semibold">Produits :</h3>
              <ul className="list-disc pl-5">
                {order.items.map((item, idx) => (
                  <li key={idx}>
                    {item.product?.name} × {item.quantity}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex gap-2">
                {order.status === "pending" && (
                  <button
                    onClick={() => handleStatusChange(order.id, "preparing")}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                  >
                    👨‍🍳 Marquer en préparation
                  </button>
                )}
                {order.status === "preparing" && (
                  <button
                    onClick={() => handleStatusChange(order.id, "ready")}
                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
                  >
                    ✅ Marquer prête
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

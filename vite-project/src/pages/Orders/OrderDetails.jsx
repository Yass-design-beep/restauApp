import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getOrderById } from "../../api/orders";
import { createPayment } from "../../api/payments";

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState("cash"); // par défaut espèces
  const [paying, setPaying] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const statusLabels = {
    pending: "En attente",
    preparing: "En préparation",
    ready: "Prête",
    served: "Servie",
  };

  const statusColors = {
    pending: "bg-red-100 text-red-700 border-red-400",
    preparing: "bg-yellow-100 text-yellow-700 border-yellow-400",
    ready: "bg-green-100 text-green-700 border-green-400",
    served: "bg-blue-100 text-blue-700 border-blue-400",
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const data = await getOrderById(id);
      setOrder(data);
    } catch (error) {
      console.error("Erreur lors de la récupération de la commande:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    try {
      setPaying(true);
      await createPayment(order.id, {
        method: paymentMethod,
        amount: order.total,
      });
      setSuccessMessage(`✅ Paiement enregistré en ${paymentMethod}`);
      // refresh order ou rediriger vers liste
      setTimeout(() => {
        navigate("/cashier/orders");
      }, 1500);
    } catch (error) {
      console.error("Erreur lors du paiement:", error);
      alert("❌ Échec de l'enregistrement du paiement");
    } finally {
      setPaying(false);
    }
  };

  if (loading) return <p className="text-center py-6">Chargement...</p>;
  if (!order) return <p className="text-center py-6">Commande introuvable.</p>;

  return (
    <div className="p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
      >
        ⬅ Retour
      </button>

      <h1 className="text-2xl font-bold mb-4">
        Détails de la commande #{order.id}
      </h1>

      {successMessage && (
        <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded">
          {successMessage}
        </div>
      )}

      <div className="bg-white p-6 shadow-md rounded-lg">
        <p><strong>Table :</strong> {order.table_id}</p>
        <p>
          <strong>Statut :</strong>{" "}
          <span
            className={`px-2 py-1 rounded border text-sm font-semibold ${statusColors[order.status]}`}
          >
            {statusLabels[order.status]}
          </span>
        </p>
        <p><strong>Total :</strong> {order.total} FCFA</p>
        <p><strong>Créée par :</strong> {order.user?.name}</p>

        <h2 className="text-xl font-semibold mt-4 mb-2">Produits</h2>
        <ul className="list-disc pl-6">
          {order.items && order.items.length > 0 ? (
            order.items.map((item, idx) => (
              <li key={idx}>
                {item.product?.name} — {item.quantity} × {item.product?.price} FCFA
              </li>
            ))
          ) : (
            <p>Aucun produit associé.</p>
          )}
        </ul>

        {/* Paiement disponible seulement quand la commande est prête */}
        {order.status === "ready" && (
          <div className="mt-6">
            <label className="block mb-2 font-semibold">
              Choisir le mode de paiement :
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="border rounded p-2 mb-4 w-full"
            >
              <option value="cash">Espèces</option>
              <option value="card">Carte bancaire</option>
              <option value="mobile_money">Mobile Money</option>
            </select>

            <button
              onClick={handlePayment}
              disabled={paying}
              className={`${
                paying ? "bg-gray-400 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-700"
              } text-white px-4 py-2 rounded w-full`}
            >
              {paying ? "Encaissement en cours..." : `💰 Encaisser (${order.total} FCFA)`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { getPayments } from "../../api/payments";

export default function PaymentsList() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const data = await getPayments();
      setPayments(data);
    } catch (error) {
      console.error("Erreur lors de la récupération des paiements:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center py-6">Chargement...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Historique des paiements</h1>

      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Commande</th>
            <th className="p-2 border">Montant</th>
            <th className="p-2 border">Méthode</th>
            <th className="p-2 border">Effectué par</th>
            <th className="p-2 border">Date</th>
          </tr>
        </thead>
        <tbody>
          {payments.length > 0 ? (
            payments.map((p) => (
              <tr key={p.id} className="border">
                <td className="p-2 border">#{p.order_id}</td>
                <td className="p-2 border">{p.amount} FCFA</td>
                <td className="p-2 border">{p.method}</td>
                <td className="p-2 border">{p.user?.name}</td>
                <td className="p-2 border">
                  {new Date(p.created_at).toLocaleString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="p-2 text-center">
                Aucun paiement trouvé.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

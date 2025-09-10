import axios from "./axios";

// Récupérer tous les paiements
export const getPayments = async () => {
  const res = await axios.get("/payments");
  return res.data;
};

// Créer un paiement (lié à une commande)
export const createPayment = async (orderId, data) => {
  const res = await axios.post(`/orders/${orderId}/pay`, data);
  return res.data;
};

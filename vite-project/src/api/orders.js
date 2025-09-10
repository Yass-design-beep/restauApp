import axios from "./axios";

// Récupérer toutes les commandes
export const getOrders = async () => {
  const res = await axios.get("/orders");
  return res.data;
};

// Récupérer une commande par ID
export const getOrderById = async (id) => {
  const res = await axios.get(`/orders/${id}`);
  return res.data;
};

// Supprimer une commande
export const deleteOrder = async (id) => {
  const res = await axios.delete(`/orders/${id}`);
  return res.data;
};

// Mettre à jour une commande (ex: statut)
export const updateOrder = async (id, data) => {
  const res = await axios.put(`/orders/${id}`, data);
  return res.data;
};

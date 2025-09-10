import axios from "./axios";

// Récupérer tous les produits
export const getProducts = async () => {
  const res = await axios.get("/products");
  return res.data;
};

// Récupérer un produit par ID
export const getProductById = async (id) => {
  const res = await axios.get(`/products/${id}`);
  return res.data;
};

// Créer un produit
export const createProduct = async (product) => {
  const res = await axios.post("/products", product);
  return res.data;
};

// Modifier un produit
export const updateProduct = async (id, product) => {
  const res = await axios.put(`/products/${id}`, product);
  return res.data;
};

// Supprimer un produit
export const deleteProduct = async (id) => {
  const res = await axios.delete(`/products/${id}`);
  return res.data;
};

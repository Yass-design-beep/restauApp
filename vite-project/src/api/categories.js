import axios from "./axios";

// Récupérer toutes les catégories
export const getCategories = async () => {
  const res = await axios.get("/categories");
  return res.data;
};

// Récupérer une catégorie par ID
export const getCategoryById = async (id) => {
  const res = await axios.get(`/categories/${id}`);
  return res.data;
};

// Créer une catégorie
export const createCategory = async (category) => {
  const res = await axios.post("/categories", category);
  return res.data;
};

// Modifier une catégorie
export const updateCategory = async (id, category) => {
  const res = await axios.put(`/categories/${id}`, category);
  return res.data;
};

// Supprimer une catégorie
export const deleteCategory = async (id) => {
  const res = await axios.delete(`/categories/${id}`);
  return res.data;
};

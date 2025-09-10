import React, { useEffect, useState } from "react";
import {
  createProduct,
  getProductById,
  updateProduct,
} from "../../api/products";
import { useNavigate, useParams } from "react-router-dom";

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    price: "",
    category_id: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const data = await getProductById(id);
      setForm({
        name: data.name,
        price: data.price,
        category_id: data.category_id,
      });
    } catch (error) {
      console.error("Erreur lors du chargement du produit:", error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) {
        await updateProduct(id, form);
      } else {
        await createProduct(form);
      }
      // ✅ redirection correcte
      navigate("/admin/products");
    } catch (error) {
      console.error("Erreur lors de l'enregistrement:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        {id ? "Modifier le produit" : "Ajouter un produit"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nom du produit"
          className="w-full border rounded p-2"
          required
        />
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Prix (FCFA)"
          className="w-full border rounded p-2"
          required
        />
        <input
          type="text"
          name="category_id"
          value={form.category_id}
          onChange={handleChange}
          placeholder="ID de catégorie"
          className="w-full border rounded p-2"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          {loading ? "Enregistrement..." : "✅ Enregistrer"}
        </button>
      </form>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import {
  createCategory,
  getCategoryById,
  updateCategory,
} from "../../api/categories";
import { useNavigate, useParams } from "react-router-dom";

export default function CategoryForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) fetchCategory();
  }, [id]);

  const fetchCategory = async () => {
    try {
      const data = await getCategoryById(id);
      setForm({ name: data.name });
    } catch (error) {
      console.error("Erreur lors du chargement de la catégorie:", error);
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
        await updateCategory(id, form);
      } else {
        await createCategory(form);
      }
      // ✅ redirection correcte
      navigate("/admin/categories");
    } catch (error) {
      console.error("Erreur lors de l'enregistrement:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        {id ? "Modifier la catégorie" : "Ajouter une catégorie"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nom de la catégorie"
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

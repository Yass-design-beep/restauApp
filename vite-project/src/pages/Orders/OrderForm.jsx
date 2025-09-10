import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../../api/products";
import { createOrder } from "../../api/orders";

export default function OrderForm() {
  const navigate = useNavigate();
  const [tableId, setTableId] = useState("");
  const [products, setProducts] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Erreur lors de la récupération des produits:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = (product) => {
    const exists = selectedItems.find((item) => item.product_id === product.id);
    if (exists) {
      setSelectedItems(
        selectedItems.map((item) =>
          item.product_id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setSelectedItems([...selectedItems, { product_id: product.id, quantity: 1, product }]);
    }
  };

  const handleQuantityChange = (id, qty) => {
    setSelectedItems(
      selectedItems.map((item) =>
        item.product_id === id ? { ...item, quantity: Math.max(1, qty) } : item
      )
    );
  };

  const handleRemoveProduct = (id) => {
    setSelectedItems(selectedItems.filter((item) => item.product_id !== id));
  };

  const total = selectedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!tableId || selectedItems.length === 0) {
      alert("Veuillez choisir une table et au moins un produit.");
      return;
    }

    try {
      await createOrder({
        table_id: tableId,
        items: selectedItems.map((item) => ({
          product_id: item.product_id,
          quantity: item.quantity,
        })),
      });
      alert("✅ Commande créée avec succès !");
      navigate("/cashier/orders");
    } catch (error) {
      console.error("Erreur lors de la création de la commande:", error);
      alert("❌ Impossible de créer la commande");
    }
  };

  if (loading) return <p className="text-center py-6">Chargement...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">➕ Nouvelle Commande</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 shadow-md rounded-lg">
        {/* Table */}
        <label className="block mb-2 font-semibold">Table :</label>
        <input
          type="number"
          value={tableId}
          onChange={(e) => setTableId(e.target.value)}
          placeholder="Numéro de la table"
          className="border rounded p-2 w-full mb-4"
        />

        {/* Produits disponibles */}
        <h2 className="text-xl font-semibold mb-2">Produits disponibles</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="border p-4 rounded shadow hover:shadow-lg transition cursor-pointer"
              onClick={() => handleAddProduct(p)}
            >
              <p className="font-bold">{p.name}</p>
              <p>{p.price} FCFA</p>
            </div>
          ))}
        </div>

        {/* Produits sélectionnés */}
        <h2 className="text-xl font-semibold mb-2">Commande</h2>
        {selectedItems.length === 0 ? (
          <p className="text-gray-500">Aucun produit sélectionné.</p>
        ) : (
          <table className="w-full border-collapse mb-4">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 border">Produit</th>
                <th className="p-2 border">Quantité</th>
                <th className="p-2 border">Prix</th>
                <th className="p-2 border">Total</th>
                <th className="p-2 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {selectedItems.map((item) => (
                <tr key={item.product_id} className="text-center">
                  <td className="p-2 border">{item.product.name}</td>
                  <td className="p-2 border">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) =>
                        handleQuantityChange(item.product_id, parseInt(e.target.value))
                      }
                      className="w-16 border rounded p-1 text-center"
                    />
                  </td>
                  <td className="p-2 border">{item.product.price} FCFA</td>
                  <td className="p-2 border">
                    {item.product.price * item.quantity} FCFA
                  </td>
                  <td className="p-2 border">
                    <button
                      type="button"
                      onClick={() => handleRemoveProduct(item.product_id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                    >
                      ❌
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <p className="text-xl font-bold text-right mb-4">
          Total : {total} FCFA
        </p>

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded w-full"
        >
          ✅ Enregistrer la commande
        </button>
      </form>
    </div>
  );
}

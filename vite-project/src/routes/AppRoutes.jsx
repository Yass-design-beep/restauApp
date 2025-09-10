import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Auth
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";

// Dashboards
import AdminDashboard from "../pages/Dashboard/AdminDashboard";
import CashierDashboard from "../pages/Dashboard/CashierDashboard";
import KitchenDashboard from "../pages/Dashboard/KitchenDashboard";

// Produits & Catégories (Admin)
import CategoriesList from "../pages/Products/CategoriesList";
import ProductsList from "../pages/Products/ProductsList";
import CategoryForm from "../pages/Products/CategoryForm";
import ProductForm from "../pages/Products/ProductForm";

// Commandes & Paiements
import OrdersList from "../pages/Orders/OrdersList";
import OrderDetails from "../pages/Orders/OrderDetails";
import PaymentsList from "../pages/Payments/PaymentsList";

// Profil
import Profile from "../pages/Profile/Profile";

export default function AppRoutes() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <BrowserRouter>
      <Routes>
        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {token ? (
          <>
            {/* Profil accessible à tous */}
            <Route path="/profile" element={<Profile />} />

            {/* Admin */}
            {role === "admin" && (
              <>
                <Route path="/admin" element={<AdminDashboard />} />

                {/* Catégories */}
                <Route path="/admin/categories" element={<CategoriesList />} />
                <Route path="/admin/categories/new" element={<CategoryForm />} />
                <Route
                  path="/admin/categories/:id/edit"
                  element={<CategoryForm />}
                />

                {/* Produits */}
                <Route path="/admin/products" element={<ProductsList />} />
                <Route path="/admin/products/new" element={<ProductForm />} />
                <Route
                  path="/admin/products/:id/edit"
                  element={<ProductForm />}
                />

                {/* Commandes */}
                <Route path="/admin/orders" element={<OrdersList />} />
                <Route path="/admin/orders/:id" element={<OrderDetails />} />

                {/* Historique paiements */}
                <Route path="/admin/payments" element={<PaymentsList />} />
              </>
            )}

            {/* Caissier */}
            {role === "cashier" && (
              <>
                <Route path="/cashier" element={<CashierDashboard />} />
                <Route path="/cashier/orders" element={<OrdersList />} />
                <Route path="/cashier/orders/:id" element={<OrderDetails />} />
                <Route path="/cashier/payments" element={<PaymentsList />} />
              </>
            )}

            {/* Cuisinier */}
            {role === "cook" && (
              <Route path="/kitchen" element={<KitchenDashboard />} />
            )}
          </>
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </BrowserRouter>
  );
}

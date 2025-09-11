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
import OrderForm from "../pages/Orders/OrderForm"; // ➕ formulaire de commande
import PaymentsList from "../pages/Payments/PaymentsList";

// Profil
import Profile from "../pages/Profile/Profile";

// Layout global
import MainLayout from "../components/MainLayout";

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
            <Route
              path="/profile"
              element={
                <MainLayout>
                  <Profile />
                </MainLayout>
              }
            />

            {/* Admin */}
            {role === "admin" && (
              <>
                <Route
                  path="/admin"
                  element={
                    <MainLayout>
                      <AdminDashboard />
                    </MainLayout>
                  }
                />

                {/* Catégories */}
                <Route
                  path="/admin/categories"
                  element={
                    <MainLayout>
                      <CategoriesList />
                    </MainLayout>
                  }
                />
                <Route
                  path="/admin/categories/new"
                  element={
                    <MainLayout>
                      <CategoryForm />
                    </MainLayout>
                  }
                />
                <Route
                  path="/admin/categories/:id/edit"
                  element={
                    <MainLayout>
                      <CategoryForm />
                    </MainLayout>
                  }
                />

                {/* Produits */}
                <Route
                  path="/admin/products"
                  element={
                    <MainLayout>
                      <ProductsList />
                    </MainLayout>
                  }
                />
                <Route
                  path="/admin/products/new"
                  element={
                    <MainLayout>
                      <ProductForm />
                    </MainLayout>
                  }
                />
                <Route
                  path="/admin/products/:id/edit"
                  element={
                    <MainLayout>
                      <ProductForm />
                    </MainLayout>
                  }
                />

                {/* Commandes */}
                <Route
                  path="/admin/orders"
                  element={
                    <MainLayout>
                      <OrdersList />
                    </MainLayout>
                  }
                />
                <Route
                  path="/admin/orders/:id"
                  element={
                    <MainLayout>
                      <OrderDetails />
                    </MainLayout>
                  }
                />

                {/* Historique paiements */}
                <Route
                  path="/admin/payments"
                  element={
                    <MainLayout>
                      <PaymentsList />
                    </MainLayout>
                  }
                />
              </>
            )}

            {/* Caissier */}
            {role === "cashier" && (
              <>
                <Route
                  path="/cashier"
                  element={
                    <MainLayout>
                      <CashierDashboard />
                    </MainLayout>
                  }
                />
                <Route
                  path="/cashier/orders"
                  element={
                    <MainLayout>
                      <OrdersList />
                    </MainLayout>
                  }
                />
                <Route
                  path="/cashier/orders/new"
                  element={
                    <MainLayout>
                      <OrderForm />
                    </MainLayout>
                  }
                />
                <Route
                  path="/cashier/orders/:id"
                  element={
                    <MainLayout>
                      <OrderDetails />
                    </MainLayout>
                  }
                />
                <Route
                  path="/cashier/payments"
                  element={
                    <MainLayout>
                      <PaymentsList />
                    </MainLayout>
                  }
                />
              </>
            )}

            {/* Cuisinier */}
            {role === "cook" && (
              <Route
                path="/kitchen"
                element={
                  <MainLayout>
                    <KitchenDashboard />
                  </MainLayout>
                }
              />
            )}
          </>
        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
    </BrowserRouter>
  );
}

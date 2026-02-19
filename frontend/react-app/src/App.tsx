import React from "react";
import { Routes, Route } from "react-router-dom";
import DashboardView from "./views/DashboardView";
import MenuView from "./views/MenuView";
import StockManagementView from "./views/StockManagementView";
import ReservasView from "./views/ReservasView";
import PedidosView from "./views/PedidosView";
import CartView from "./views/CartView";
import SalonView from "./views/SalonView";
import LoginView from "./views/LoginView";
import AdminView from "./views/AdminView";
import MesasView from "./views/MesasView";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="container mx-auto p-6">
        <Routes>
          <Route path="/" element={<DashboardView />} />
          <Route path="/mesas" element={<MesasView />} />
          <Route path="/menu" element={<MenuView />} />
          <Route path="/stock-management" element={<StockManagementView />} />
          <Route path="/reservas" element={<ReservasView />} />
          <Route path="/pedidos" element={<PedidosView />} />
          <Route path="/cart" element={<CartView />} />
          <Route path="/salon" element={<SalonView />} />
          <Route path="/login" element={<LoginView />} />
          <Route path="/admin" element={<AdminView />} />
        </Routes>
      </main>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import { useUser } from "../context/UserContext";
import axios from "axios";

export default function Navbar() {
  const { user, setUser } = useUser();

  function handleLogout() {
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];
    setUser(null);
  }

  return (
    <nav className="bg-white shadow p-4">
      <div className="container mx-auto flex gap-4 items-center flex-wrap">
        <Link to="/" className="font-bold">MastroBistro</Link>
        <Link to="/menu" className="text-sm">Menú</Link>
        <Link to="/stock-management" className="text-sm">Gestionar Stock</Link>
        <Link to="/reservas" className="text-sm">Reservas</Link>
        <Link to="/pedidos" className="text-sm">Pedidos</Link>
        <Link to="/salon" className="text-sm">Salón</Link>
        <div className="ml-auto flex items-center gap-3">
          <Link to="/cart" className="text-sm bg-blue-600 text-white px-3 py-1 rounded">Carrito</Link>
          {!user ? (
            <Link to="/login" className="text-sm px-3 py-1 border rounded">Login</Link>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-sm">{user.nombre}</span>
              <button onClick={handleLogout} className="text-sm px-3 py-1 border rounded">Cerrar sesión</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

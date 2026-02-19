import React, { useEffect } from "react";
import { Producto } from "../models/producto";
import { useAppStore } from "../store/useAppStore";

export default function MenuView() {
  const productos = useAppStore((s) => s.productos);
  const fetchProductos = useAppStore((s) => s.fetchProductos);
  const addToCart = useAppStore((s) => s.addToCart);
  const loading = useAppStore((s) => s.loading);

  useEffect(() => {
    fetchProductos();
  }, []);

  if (loading) return <div>Cargando menú...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Menú</h1>
      <ul className="space-y-2">
        {productos.map((p: Producto) => (
          <li key={p.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{p.nombre} — ${p.precio}</div>
              <div className="text-sm text-gray-600">{p.disponible ? "Disponible" : "Agotado"}</div>
            </div>
            <div>
              <button className="px-3 py-1 bg-blue-600 text-white rounded" disabled={!p.disponible} onClick={() => addToCart(p)}>
                Añadir
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

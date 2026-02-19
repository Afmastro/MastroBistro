import React, { useState, useEffect } from "react";
import * as ProductosService from "../services/productos";
import { Producto } from "../models/producto";

export default function StockManagementView() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(false);
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState<number>(0);
  const [disponible, setDisponible] = useState(true);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetchProductos();
  }, []);

  async function fetchProductos() {
    setLoading(true);
    try {
      const data = await ProductosService.getProductos();
      setProductos(data);
    } catch (err) {
      setMsg("Error al cargar productos");
    } finally {
      setLoading(false);
    }
  }

  async function handleAddProducto(e: React.FormEvent) {
    e.preventDefault();
    if (!nombre || precio <= 0) {
      setMsg("Nombre y precio válido requeridos");
      return;
    }

    try {
      await ProductosService.createProducto({
        nombre,
        precio,
        disponible,
      });
      setMsg("✅ Producto agregado exitosamente");
      setNombre("");
      setPrecio(0);
      setDisponible(true);
      await fetchProductos();
    } catch (err: any) {
      setMsg(`❌ Error: ${err.response?.data?.detail || err.message}`);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Gestión de Stock</h1>

      {/* Formulario para agregar producto */}
      <div className="bg-white p-6 rounded shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Agregar Producto</h2>
        <form onSubmit={handleAddProducto} className="space-y-3 max-w-md">
          <input
            className="w-full p-2 border rounded"
            type="text"
            placeholder="Nombre del producto"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />

          <input
            className="w-full p-2 border rounded"
            type="number"
            placeholder="Precio"
            value={precio}
            onChange={(e) => setPrecio(Number(e.target.value))}
            step="0.01"
            min="0"
            required
          />

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={disponible}
              onChange={(e) => setDisponible(e.target.checked)}
            />
            <span>Disponible</span>
          </label>

          <button className="px-4 py-2 bg-green-600 text-white rounded">
            Agregar Producto
          </button>
        </form>

        {msg && (
          <div className={`mt-3 p-3 rounded ${msg.includes("✅") ? "bg-green-100" : "bg-red-100"}`}>
            {msg}
          </div>
        )}
      </div>

      {/* Listado de productos */}
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">
          Productos en Stock ({productos.length})
        </h2>

        {loading ? (
          <p>Cargando productos...</p>
        ) : productos.length === 0 ? (
          <p className="text-gray-600">No hay productos aún. Agrega uno arriba.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {productos.map((p) => (
              <div key={p.id} className="bg-gray-50 p-4 rounded border">
                <div className="font-semibold text-lg">{p.nombre}</div>
                <div className="text-gray-600 text-sm mt-1">Precio: ${p.precio.toFixed(2)}</div>
                <div className="mt-3">
                  <span
                    className={`px-2 py-1 rounded text-sm text-white ${
                      p.disponible ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    {p.disponible ? "Disponible" : "Agotado"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { useAppStore } from "../store/useAppStore";

export default function CartView() {
  const cart = useAppStore((s) => s.cart);
  const removeFromCart = useAppStore((s) => s.removeFromCart);
  const submitCartAsPedido = useAppStore((s) => s.submitCartAsPedido);
  const [mesaId, setMesaId] = useState<number>(0);
  const [msg, setMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await submitCartAsPedido(mesaId);
      setMsg("Pedido creado");
    } catch (err: any) {
      setMsg(String(err?.response?.data?.detail || err.message || err));
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Carrito</h1>
      <ul className="space-y-2 mb-4">
        {cart.map((c) => (
          <li key={c.producto.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{c.producto.nombre} x{c.cantidad}</div>
              <div className="text-sm text-gray-600">${(c.producto.precio ?? 0) * c.cantidad}</div>
            </div>
            <div>
              <button className="px-3 py-1 bg-red-500 text-white rounded" onClick={() => removeFromCart(c.producto.id)}>Quitar</button>
            </div>
          </li>
        ))}
      </ul>

      <form onSubmit={handleSubmit} className="max-w-md">
        <input className="w-full p-2 border rounded mb-2" type="text" inputMode="numeric" placeholder="Mesa ID" value={mesaId} onChange={(e) => setMesaId(Number(e.target.value) || 0)} />
        <button className="px-4 py-2 bg-green-600 text-white rounded">Enviar pedido</button>
        {msg && <div className="mt-3 text-sm text-gray-700">{msg}</div>}
      </form>
    </div>
  );
}

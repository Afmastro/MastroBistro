import React, { useState } from "react";
import { useAppStore } from "../store/useAppStore";

export default function PedidosView() {
  const [mesaId, setMesaId] = useState<number>(0);
  const pedidos = useAppStore((s) => s.pedidos);
  const fetchPedidosPorMesa = useAppStore((s) => s.fetchPedidosPorMesa);
  const loading = useAppStore((s) => s.loading);

  async function handleFetch(e: React.FormEvent) {
    e.preventDefault();
    if (!mesaId) return;
    await fetchPedidosPorMesa(mesaId);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Pedidos por Mesa</h1>
      <form onSubmit={handleFetch} className="mb-4 flex gap-2">
        <input className="p-2 border rounded" type="number" placeholder="Mesa ID" value={mesaId} onChange={(e) => setMesaId(Number(e.target.value))} />
        <button className="px-3 py-1 bg-blue-600 text-white rounded">Buscar</button>
      </form>

      {loading && <div>Cargando pedidos...</div>}

      <ul className="space-y-2">
        {pedidos.map((p: any) => (
          <li key={p.id} className="bg-white p-4 rounded shadow">
            <div className="font-semibold">Pedido #{p.id} — Mesa {p.mesa_id}</div>
            <div>Total: ${p.total ?? '0'}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

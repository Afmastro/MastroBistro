import React, { useEffect, useState } from "react";
import * as MesasController from "../controllers/MesasController";
import { Mesa } from "../models/mesa";

export default function MesasPage() {
  const [mesas, setMesas] = useState<Mesa[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    MesasController.fetchMesas()
      .then(setMesas)
      .catch((e) => setError(String(e)));
  }, []);

  if (error) return <div className="text-red-600">Error: {error}</div>;
  if (!mesas) return <div>Cargando mesas...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Mesas</h1>
      <div className="grid grid-cols-4 gap-4">
        {mesas.map((m) => (
          <div key={m.id} className="bg-white p-4 rounded shadow">
            <div className="font-semibold">Mesa {m.id}</div>
            <div>Estado: {m.estado}</div>
            <div className="mt-2 flex gap-2">
              <button className="px-2 py-1 bg-green-500 text-white rounded" onClick={async () => { await MesasController.iniciarMesa(m.id); const refreshed = await MesasController.fetchMesas(); setMesas(refreshed); }}>
                Iniciar
              </button>
              <button className="px-2 py-1 bg-gray-200 rounded" onClick={async () => { const payload = { estado: 'libre' }; await MesasController.updateMesa(m.id, payload); const refreshed = await MesasController.fetchMesas(); setMesas(refreshed); }}>
                Marcar libre
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { Reserva } from "../models/reserva";
import { useAppStore } from "../store/useAppStore";

export default function ReservasView() {
  const reservas = useAppStore((s) => s.reservas);
  const fetchReservas = useAppStore((s) => s.fetchReservas);
  const crearReserva = useAppStore((s) => s.crearReserva);
  const loading = useAppStore((s) => s.loading);

  const [form, setForm] = useState({ nombre: "", fecha: "", mesa_id: 0, personas: 1 });
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchReservas();
  }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!form.nombre || !form.fecha || !form.mesa_id) {
      setMsg("Completa nombre, fecha y mesa");
      return;
    }
    try {
      await crearReserva({ nombre: form.nombre, fecha: form.fecha, personas: form.personas, id: 0 } as any);
      setMsg("Reserva creada");
      setForm({ nombre: "", fecha: "", mesa_id: 0, personas: 1 });
    } catch (err: any) {
      setMsg(String(err?.response?.data?.detail || err.message || err));
    }
  }

  if (loading && reservas.length === 0) return <div>Cargando reservas...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Reservas</h1>

      <form onSubmit={handleCreate} className="bg-white p-4 rounded shadow mb-6 max-w-md">
        <div className="mb-2">
          <input className="w-full p-2 border rounded" placeholder="Nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} />
        </div>
        <div className="mb-2">
          <input className="w-full p-2 border rounded" placeholder="Fecha (YYYY-MM-DD HH:MM)" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} />
        </div>
        <div className="mb-2 grid grid-cols-2 gap-2">
          <input className="p-2 border rounded" type="number" placeholder="Mesa ID" value={form.mesa_id} onChange={(e) => setForm({ ...form, mesa_id: Number(e.target.value) })} />
          <input className="p-2 border rounded" type="number" placeholder="Personas" value={form.personas} onChange={(e) => setForm({ ...form, personas: Number(e.target.value) })} />
        </div>
        <button className="px-4 py-2 bg-green-600 text-white rounded">Crear reserva</button>
        {msg && <div className="mt-3 text-sm text-gray-700">{msg}</div>}
      </form>

      <ul className="space-y-2">
        {reservas.map((r: Reserva) => (
          <li key={r.id} className="bg-white p-4 rounded shadow">
            <div className="font-semibold">{(r as any).nombre ?? 'Cliente'} — {(r as any).fecha ?? (r as any).fecha_hora}</div>
            <div>{(r as any).personas ?? 'N/A'} personas</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

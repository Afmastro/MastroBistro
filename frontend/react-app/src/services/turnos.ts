import axios from "axios";
import { Turno } from "../models/turno";
import { API_URL } from "../config";

export async function abrirTurno(payload: Partial<Turno>) {
  const res = await axios.post(`${API_URL}/turnos/abrir`, payload);
  return res.data;
}

export async function cerrarTurno(turno_id: number) {
  const res = await axios.post(`${API_URL}/turnos/cerrar/${turno_id}`);
  return res.data;
}

import axios from "axios";
import { Reserva } from "../models/reserva";
import { API_URL } from "../config";

export async function crearReserva(payload: Partial<Reserva>) {
  const res = await axios.post(`${API_URL}/reserva`, payload);
  return res.data;
}

export async function getReservas(): Promise<Reserva[]> {
  const res = await axios.get<Reserva[]>(`${API_URL}/reservas`);
  return res.data;
}

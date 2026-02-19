import axios from "axios";
import { API_URL } from "../config";

export interface Mesa {
  id: number;
  estado: string;
}

export async function getMesas(): Promise<Mesa[]> {
  const response = await axios.get<Mesa[]>(`${API_URL}/mesas/`);
  return response.data;
}

export async function updateMesa(mesa_id: number, payload: Partial<Mesa>) {
  const res = await axios.put(`${API_URL}/mesas/${mesa_id}`, payload);
  return res.data;
}

export async function iniciarMesa(mesa_id: number) {
  const res = await axios.put(`${API_URL}/mesas/iniciar/${mesa_id}`);
  return res.data;
}

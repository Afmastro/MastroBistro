import axios from "axios";
import { Pedido } from "../models/pedido";
import { API_URL } from "../config";

export async function crearPedido(payload: Partial<Pedido>) {
  const res = await axios.post(`${API_URL}/pedidos/crear`, payload);
  return res.data;
}

export async function getPedidosPorMesa(mesa_id: number): Promise<Pedido[]> {
  const res = await axios.get<Pedido[]>(`${API_URL}/pedidos/mesa/${mesa_id}`);
  return res.data;
}

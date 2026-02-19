import axios from "axios";
import { Producto } from "../models/producto";
import { API_URL } from "../config";

export async function getProductos(): Promise<Producto[]> {
  const res = await axios.get<Producto[]>(`${API_URL}/productos/`);
  return res.data;
}

export async function createProducto(payload: Partial<Producto>) {
  const res = await axios.post(`${API_URL}/productos/create`, payload);
  return res.data;
}

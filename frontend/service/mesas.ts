import axios from "axios";
import { Mesa } from "../types/mesa";

const API_URL = "http://localhost:8000"; // ajustá según tu backend

export async function getMesas(): Promise<Mesa[]> {
  const response = await axios.get<Mesa[]>(`${API_URL}/mesas/`);
  return response.data;
}
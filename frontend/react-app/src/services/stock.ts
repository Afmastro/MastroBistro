import axios from "axios";
import { API_URL } from "../config";

export async function getStock() {
  const res = await axios.get(`${API_URL}/stock`);
  return res.data;
}

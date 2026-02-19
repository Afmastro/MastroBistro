import axios from "axios";
import { User } from "../models/user";
import { API_URL } from "../config";

export async function createUser(payload: Partial<User>) {
  const res = await axios.post(`${API_URL}/users/create`, payload);
  return res.data;
}

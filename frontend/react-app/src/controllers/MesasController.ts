import * as MesasService from "../services/mesas";
import { Mesa } from "../models/mesa";

export async function fetchMesas(): Promise<Mesa[]> {
  return MesasService.getMesas();
}

export async function iniciarMesa(mesa_id: number) {
  return MesasService.iniciarMesa(mesa_id);
}

export async function updateMesa(mesa_id: number, payload: Partial<Mesa>) {
  return MesasService.updateMesa(mesa_id, payload);
}

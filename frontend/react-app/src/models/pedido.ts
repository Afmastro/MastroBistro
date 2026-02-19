import { Producto } from "./producto";

export interface Pedido {
  id: number;
  mesa_id: number;
  productos: Producto[];
  total: number;
}

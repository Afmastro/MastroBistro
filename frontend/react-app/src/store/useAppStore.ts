import create from "zustand";
import { Producto } from "../models/producto";
import { Reserva } from "../models/reserva";
import { Pedido } from "../models/pedido";
import * as ProductosService from "../services/productos";
import * as ReservasService from "../services/reservas";
import * as PedidosService from "../services/pedidos";

type AppState = {
  productos: Producto[];
  reservas: Reserva[];
  pedidos: Pedido[];
  loading: boolean;
  cart: { producto: Producto; cantidad: number }[];
  fetchProductos: () => Promise<void>;
  fetchReservas: () => Promise<void>;
  crearReserva: (payload: Partial<Reserva>) => Promise<any>;
  fetchPedidosPorMesa: (mesa_id: number) => Promise<void>;
  crearPedido: (payload: Partial<Pedido>) => Promise<any>;
  addToCart: (producto: Producto, cantidad?: number) => void;
  removeFromCart: (productoId: number) => void;
  clearCart: () => void;
  submitCartAsPedido: (mesa_id: number) => Promise<any>;
};

export const useAppStore = create<AppState>((set, get) => ({
  productos: [],
  reservas: [],
  pedidos: [],
  loading: false,
  cart: [],
  fetchProductos: async () => {
    set({ loading: true });
    try {
      const p = await ProductosService.getProductos();
      set({ productos: p });
    } finally {
      set({ loading: false });
    }
  },
  fetchReservas: async () => {
    set({ loading: true });
    try {
      const r = await ReservasService.getReservas();
      set({ reservas: r });
    } finally {
      set({ loading: false });
    }
  },
  crearReserva: async (payload: Partial<Reserva>) => {
    const res = await ReservasService.crearReserva(payload);
    await get().fetchReservas();
    return res;
  },
  fetchPedidosPorMesa: async (mesa_id: number) => {
    set({ loading: true });
    try {
      const p = await PedidosService.getPedidosPorMesa(mesa_id);
      set({ pedidos: p });
    } finally {
      set({ loading: false });
    }
  },
  crearPedido: async (payload: Partial<Pedido>) => {
    const res = await PedidosService.crearPedido(payload as any);
    return res;
  },
  addToCart: (producto: Producto, cantidad = 1) => {
    const existing = get().cart.find((c) => c.producto.id === producto.id);
    if (existing) {
      set({ cart: get().cart.map((c) => c.producto.id === producto.id ? { ...c, cantidad: c.cantidad + cantidad } : c) });
    } else {
      set({ cart: [...get().cart, { producto, cantidad }] });
    }
  },
  removeFromCart: (productoId: number) => {
    set({ cart: get().cart.filter((c) => c.producto.id !== productoId) });
  },
  clearCart: () => set({ cart: [] }),
  submitCartAsPedido: async (mesa_id: number) => {
    const cart = get().cart;
    if (!cart.length) throw new Error("Carrito vacío");
    const productosPayload = cart.map((c) => ({ id: c.producto.id, cantidad: c.cantidad }));
    const payload: Partial<Pedido> = {
      mesa_id,
      productos: cart.map((c) => ({ ...c.producto } as any)),
      total: cart.reduce((s, c) => s + (c.producto.precio ?? 0) * c.cantidad, 0),
    };
    const res = await PedidosService.crearPedido(payload as any);
    set({ cart: [] });
    return res;
  },
}));

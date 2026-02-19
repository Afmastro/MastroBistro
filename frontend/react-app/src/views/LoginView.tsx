import React, { useState } from "react";
import { useUser } from "../context/UserContext";

export default function LoginView() {
  const { setUser, register, login } = useUser();
  const [email, setEmail] = useState("");
  const [nombre, setNombre] = useState("");
  const [password, setPassword] = useState("");
  const [id, setId] = useState(0);
  const [rol, setRol] = useState("user");
  const [msg, setMsg] = useState<string | null>(null);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    try {
      await register({ id, nombre, email, password, rol });
      setUser({ id, email, nombre });
      setMsg("Registrado y conectado");
    } catch (err: any) {
      setMsg(String(err?.response?.data?.detail || err.message || err));
    }
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    try {
      const auth = await login(email, password);
      setMsg("Login exitoso");
      // optionally fetch user info later
    } catch (err: any) {
      setMsg(String(err?.response?.data?.detail || err.message || err));
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Login / Registro</h1>
      <form onSubmit={handleRegister} className="space-y-3">
        <input className="w-full p-2 border rounded" placeholder="ID (num)" type="number" value={id} onChange={(e) => setId(Number(e.target.value))} />
        <input className="w-full p-2 border rounded" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
        <input className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full p-2 border rounded" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <label className="flex items-center gap-2">
          <span>Rol (solo dev):</span>
          <select value={rol} onChange={(e) => setRol(e.target.value)} className="p-2 border rounded">
            <option value="user">user</option>
            <option value="admin">admin</option>
          </select>
        </label>
        <button className="px-4 py-2 bg-blue-600 text-white rounded">Registrar y Entrar</button>
      </form>

      <hr className="my-4" />

      <form onSubmit={handleLogin} className="space-y-3">
        <h2 className="text-lg font-semibold">Ya tienes cuenta? Logueate</h2>
        <input className="w-full p-2 border rounded" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full p-2 border rounded" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="px-4 py-2 bg-gray-700 text-white rounded">Login</button>
      </form>

      {msg && <div className="mt-3 text-sm text-gray-700">{msg}</div>}
    </div>
  );
}

import { useEffect, useState } from "react";
import { getMesas } from "services/mesas";
import { Mesa } from "../types/mesa";

export default function Salon() {
  const [mesas, setMesas] = useState<Mesa[]>([]);

  useEffect(() => {
    getMesas().then(data => setMesas(data));
  }, []);

  return (
    <div>
      <h1>Salón</h1>
      <div style={{ display: "flex", gap: "10px" }}>
        {mesas.map(mesa => (
          <div key={mesa.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
            Mesa {mesa.numero} - Estado: {mesa.estado}
          </div>
        ))}
      </div>
    </div>
  );
}
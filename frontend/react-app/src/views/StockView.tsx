import React, { useEffect, useState } from "react";
import { getStock } from "../services/stock";

export default function StockView() {
  const [stock, setStock] = useState<any>(null);

  useEffect(() => {
    getStock().then(setStock).catch(() => setStock([]));
  }, []);

  if (!stock) return <div>Cargando stock...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Stock</h1>
      <pre className="bg-white p-4 rounded shadow">{JSON.stringify(stock, null, 2)}</pre>
    </div>
  );
}

"use client";
import { useEffect } from "react";

// Regista a compra no Pixel da Meta (uma vez por sessão de pagamento).
export default function Pixel({ id, valor, moeda, modelo }: { id: string; valor: number; moeda: string; modelo: string }) {
  useEffect(() => {
    try {
      const k = "compra_" + id;
      if (sessionStorage.getItem(k)) return;
      (window as unknown as { fbq?: (...x: unknown[]) => void }).fbq?.("track", "Purchase", { value: valor, currency: moeda, content_name: `pacote-tecnico-${modelo}` }, { eventID: id });
      sessionStorage.setItem(k, "1");
    } catch {}
  }, [id, valor, moeda, modelo]);
  return null;
}

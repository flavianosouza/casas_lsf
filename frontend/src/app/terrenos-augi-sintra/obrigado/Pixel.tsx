"use client";
import { useEffect } from "react";

// Regista a compra no Pixel da Meta (uma vez por sessão de pagamento).
export default function Pixel({ id }: { id: string }) {
  useEffect(() => {
    try {
      const k = "compra_" + id;
      if (sessionStorage.getItem(k)) return;
      (window as unknown as { fbq?: (...x: unknown[]) => void }).fbq?.("track", "Purchase", { value: 49, currency: "EUR", content_name: "terrenos-augi-sintra" }, { eventID: id });
      sessionStorage.setItem(k, "1");
    } catch {}
  }, [id]);
  return null;
}

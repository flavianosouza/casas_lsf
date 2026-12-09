"use client";

import { useEffect } from "react";
import { PACOTES } from "../pacotes";

/** Envia a compra ao pixel da Meta uma só vez por pagamento (para os anúncios otimizarem para vendas). */
export default function PixelCompra({ sid, pacote, moeda }: { sid: string; pacote: string; moeda: string }) {
  useEffect(() => {
    const p = PACOTES.find((x) => x.id === pacote);
    if (!sid || !p) return;
    const m = moeda === "br" ? "br" : "pt";
    const k = "r3d_compra_" + sid;
    try { if (localStorage.getItem(k)) return; } catch {}
    let n = 0;
    const t = setInterval(() => {
      const w = window as unknown as { fbq?: (...a: unknown[]) => void };
      if (w.fbq) {
        clearInterval(t);
        w.fbq("track", "Purchase", { value: p.valor[m] / 100, currency: m === "br" ? "BRL" : "EUR", content_name: "render-3d-" + p.id }, { eventID: sid });
        try { localStorage.setItem(k, "1"); } catch {}
      } else if (++n > 40) clearInterval(t);
    }, 250);
    return () => clearInterval(t);
  }, [sid, pacote, moeda]);
  return null;
}

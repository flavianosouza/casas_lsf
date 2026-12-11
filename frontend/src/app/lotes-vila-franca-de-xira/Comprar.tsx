"use client";
import { useState } from "react";
import s from "../guia-casa-lsf/guia.module.css";

// Botão de compra: abre o checkout do Stripe (cartão ou MB WAY).
export default function Comprar({ texto = "Quero o guia por 19,99 €", cls }: { texto?: string; cls?: string }) {
  const [a, setA] = useState(false);
  const [erro, setErro] = useState("");
  async function ir() {
    setA(true); setErro("");
    try {
      const q = new URLSearchParams(window.location.search);
      const origem = [q.get("utm_campaign") || q.get("utm_source") || "", q.get("utm_content") || ""].filter(Boolean).join(":");
      const eventId = "ic_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      const r = await fetch("/api/lotes-vila-franca-de-xira/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ origem, eventId }) });
      const j = await r.json();
      if (j.url) {
        try { (window as unknown as { fbq?: (...x: unknown[]) => void }).fbq?.("track", "InitiateCheckout", { value: 19.99, currency: "EUR", content_name: "lotes-vila-franca-de-xira" }, { eventID: eventId }); } catch {}
        window.location.href = j.url; return;
      }
      setErro(j.error || "Tenta outra vez.");
    } catch { setErro("Sem ligação. Tenta outra vez."); }
    setA(false);
  }
  return (
    <span className={s.comprarWrap}>
      <button type="button" className={cls || s.btn} onClick={ir} disabled={a}>{a ? "A abrir o pagamento…" : texto}</button>
      {erro && <small className={s.erro}>{erro}</small>}
    </span>
  );
}

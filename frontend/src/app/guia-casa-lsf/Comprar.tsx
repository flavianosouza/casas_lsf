"use client";
import { useState } from "react";
import s from "./guia.module.css";

// Botão de compra: abre o checkout do Stripe (cartão, MB WAY, Multibanco).
export default function Comprar({ texto = "Quero o guia por 27 €", cls }: { texto?: string; cls?: string }) {
  const [a, setA] = useState(false);
  const [erro, setErro] = useState("");
  async function ir() {
    setA(true); setErro("");
    try {
      const r = await fetch("/api/guia/checkout", { method: "POST" });
      const j = await r.json();
      if (j.url) { window.location.href = j.url; return; }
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

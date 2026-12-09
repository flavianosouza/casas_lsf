"use client";
import { useEffect, useState } from "react";
import s from "./cia.module.css";

// Preço e botão de compra com escolha de moeda (Brasil em reais, Portugal em euros).
const PR = { essencial: { pt: "97 €", br: "R$ 497" }, completo: { pt: "197 €", br: "R$ 997" } };
export function useMoeda() {
  const [m, setM] = useState<"pt" | "br">("pt");
  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (navigator.language === "pt-BR" || tz.startsWith("America/")) setM("br");
  }, []);
  return [m, setM] as const;
}

export default function Comprar({ caixa = false, plano = "essencial" }: { caixa?: boolean; plano?: "essencial" | "completo" }) {
  const P = PR[plano];
  const [m, setM] = useMoeda();
  const [a, setA] = useState(false);
  const [erro, setErro] = useState("");
  async function ir() {
    setA(true); setErro("");
    try {
      const r = await fetch("/api/cia/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ moeda: m, plano }) });
      const j = await r.json();
      if (j.url) { window.location.href = j.url; return; }
      setErro(j.error || "Tenta outra vez.");
    } catch { setErro("Sem ligação. Tenta outra vez."); }
    setA(false);
  }
  return (
    <div className={caixa ? s.compraCaixa : s.compraLinha}>
      <div className={s.moeda} role="tablist">
        <button type="button" aria-selected={m === "pt"} onClick={() => setM("pt")}>Portugal (€)</button>
        <button type="button" aria-selected={m === "br"} onClick={() => setM("br")}>Brasil (R$)</button>
      </div>
      {caixa && <div className={s.preco}>{P[m]}<small>pagamento único · acesso imediato</small></div>}
      <button type="button" className={caixa ? s.btnGrande : s.btn} onClick={ir} disabled={a}>{a ? "A abrir o pagamento…" : `Quero entrar por ${P[m]}`}</button>
      {erro && <small className={s.erro}>{erro}</small>}
      {caixa && <p className={s.nota}>{m === "br" ? "Pix ou cartão, num pagamento seguro da Stripe." : "Cartão, MB WAY ou Multibanco, num pagamento seguro da Stripe."}</p>}
    </div>
  );
}

export function BarraFixa() {
  const [m] = useMoeda();
  return <div className={s.barra}><span>Construtora com IA · desde <b>{PR.essencial[m]}</b></span><a href="#comprar" className={s.btnBarra}>Entrar</a></div>;
}

"use client";

import { useEffect, useState } from "react";
import s from "./render.module.css";
import { PACOTES, preco, type Moeda } from "./pacotes";

/** Os três pacotes, com o preço em euros (Portugal) ou em reais (Brasil). O botão abre o pagamento do Stripe. */
export default function Pacotes() {
  const [m, setM] = useState<Moeda>("pt");
  const [aAbrir, setAAbrir] = useState("");
  const [erro, setErro] = useState("");
  useEffect(() => {
    const l = (navigator.language || "").toLowerCase();
    if (l === "pt-br" || Intl.DateTimeFormat().resolvedOptions().timeZone.startsWith("America/")) setM("br");
  }, []);

  async function comprar(id: string) {
    setErro(""); setAAbrir(id);
    const pk = PACOTES.find((x) => x.id === id);
    try {
      const w = window as unknown as { fbq?: (...a: unknown[]) => void };
      if (pk && w.fbq) w.fbq("track", "InitiateCheckout", { value: pk.valor[m] / 100, currency: m === "br" ? "BRL" : "EUR", content_name: `render-3d-${id}` });
    } catch {}
    try {
      const r = await fetch("/api/render-3d/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pacote: id, moeda: m }) });
      const j = await r.json();
      if (r.ok && j.url) { window.location.href = j.url; return; }
      setErro(j.error || "Não foi possível abrir o pagamento.");
    } catch { setErro("Sem ligação. Tenta de novo."); }
    setAAbrir("");
  }

  return (
    <>
      <div className={s.moeda} role="tablist" aria-label="País">
        <button role="tab" aria-selected={m === "pt"} onClick={() => setM("pt")}>Portugal (€)</button>
        <button role="tab" aria-selected={m === "br"} onClick={() => setM("br")}>Brasil (R$)</button>
      </div>
      <div className={s.pacotes}>
        {PACOTES.map((p) => (
          <article key={p.id} className={s.pacote} data-destaque={"destaque" in p ? "sim" : undefined}>
            {"destaque" in p && <span className={s.selo}>O mais pedido</span>}
            <h3>{p.nome}</h3>
            <strong className={s.valor}>{preco(p.valor[m], m)}</strong>
            <span className={s.prazo}>Entrega em {p.prazo}</span>
            <ul>{p.inclui.map((i) => <li key={i}>{i}</li>)}</ul>
            <button className={s.btn} onClick={() => comprar(p.id)} disabled={!!aAbrir}>
              {aAbrir === p.id ? "A abrir o pagamento…" : "Quero este pacote"}
            </button>
          </article>
        ))}
      </div>
      {erro && <p className={s.erro}>{erro}</p>}
      <p className={s.nota}>
        {m === "pt" ? "Preços com IVA incluído. Pagas com cartão, MB WAY ou Multibanco." : "Preço em reais. Pagas com cartão ou Pix, se aparecer na página de pagamento."} Preço de lançamento, com 5 vagas por semana.
        Depois de pagar, envias o PDF do projeto.
      </p>
    </>
  );
}

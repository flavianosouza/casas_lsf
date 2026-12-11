"use client";

import { useEffect, useState } from "react";
import s from "./render.module.css";
import { PACOTES, MOEDA, PAISES_FX, preco, type Moeda } from "./pacotes";
import { TEXTOS, type Lingua } from "./i18n";

/** Os três pacotes, com o preço em euros (Portugal) ou em reais (Brasil). O botão abre o pagamento do Stripe. */
export default function Pacotes({ l = "pt" }: { l?: Lingua }) {
  const t = TEXTOS[l];
  const [m, setM] = useState<Moeda>("pt");
  const [aAbrir, setAAbrir] = useState("");
  const [erro, setErro] = useState("");
  useEffect(() => {
    const pais = new URLSearchParams(window.location.search).get("pais") || "";
    if ((PAISES_FX as readonly string[]).includes(pais)) { setM(pais as Moeda); return; }
    if (l !== "pt") return;
    const nl = (navigator.language || "").toLowerCase();
    if (nl === "pt-br" || Intl.DateTimeFormat().resolvedOptions().timeZone.startsWith("America/")) setM("br");
  }, [l]);

  async function comprar(id: string) {
    setErro(""); setAAbrir(id);
    const pk = PACOTES.find((x) => x.id === id);
    const eventId = `ic_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    try {
      const w = window as unknown as { fbq?: (...a: unknown[]) => void };
      if (pk && w.fbq) w.fbq("track", "InitiateCheckout", { value: pk.valor[m] / 100, currency: MOEDA[m].toUpperCase(), content_name: `render-3d-${id}` }, { eventID: eventId });
    } catch {}
    try {
      const r = await fetch("/api/render-3d/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pacote: id, moeda: m, lingua: l, eventId }) });
      const j = await r.json();
      if (r.ok && j.url) { window.location.href = j.url; return; }
      setErro(l === "pt" ? j.error || t.erroPag : t.erroPag);
    } catch { setErro(t.semLigacao); }
    setAAbrir("");
  }

  return (
    <>
      {l === "pt" && (m === "pt" || m === "br") && <div className={s.moeda} role="tablist" aria-label="País">
        <button role="tab" aria-selected={m === "pt"} onClick={() => setM("pt")}>Portugal (€)</button>
        <button role="tab" aria-selected={m === "br"} onClick={() => setM("br")}>Brasil (R$)</button>
      </div>}
      <div className={s.pacotes}>
        {PACOTES.map((p) => (
          <article key={p.id} className={s.pacote} data-destaque={"destaque" in p ? "sim" : undefined}>
            {"destaque" in p && <span className={s.selo}>{t.maisPedido}</span>}
            <h3>{t.pacotes[p.id].nome}</h3>
            <strong className={s.valor}>{preco(p.valor[m], m)}</strong>
            <span className={s.prazo}>{t.entrega} {t.pacotes[p.id].prazo}</span>
            <ul>{t.pacotes[p.id].inclui.map((i) => <li key={i}>{i}</li>)}</ul>
            <button className={s.btn} onClick={() => comprar(p.id)} disabled={!!aAbrir}>
              {aAbrir === p.id ? t.aAbrir : t.quero}
            </button>
          </article>
        ))}
      </div>
      {erro && <p className={s.erro}>{erro}</p>}
      {(PAISES_FX as readonly string[]).includes(m) ? (
        <p className={s.nota}>{t.notaFx}</p>
      ) : l === "pt" ? (
        <p className={s.nota}>
          {m === "pt" ? "Preços com IVA incluído. Pagas com cartão, MB WAY ou Multibanco." : "Preço em reais. Pagas com cartão ou Pix, se aparecer na página de pagamento."} Preço de lançamento, com 5 vagas por semana.
          Depois de pagar, envias o PDF do projeto.
        </p>
      ) : (
        <p className={s.nota}>{t.nota}</p>
      )}
    </>
  );
}

"use client";
import { useEffect, useRef, useState } from "react";
import m from "./planta.module.css";

// Popup de captura da planta grátis, dentro da própria página de venda (ordem do Flaviano, 15/12/2026):
// qualquer link da página para /planta/<modelo> abre este popup em vez de mudar de página.
// Sem JavaScript, o link continua a levar à página de captura.
export default function PopupPlanta({ modelo, nome, titulo }: { modelo: string; nome: string; titulo: string }) {
  const [aberto, setAberto] = useState(false);
  const [f, setF] = useState({ nome: "", email: "", whatsapp: "", site: "" });
  const [ok, setOk] = useState(false);
  const [estado, setEstado] = useState<"" | "a enviar" | "feito">("");
  const [erro, setErro] = useState("");
  const [ficheiro, setFicheiro] = useState("");
  const email = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const clique = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const caminho = (a.getAttribute("href") || "").split(/[?#]/)[0];
      if (caminho !== "/planta/" + modelo) return;
      e.preventDefault();
      setAberto(true);
    };
    document.addEventListener("click", clique);
    return () => document.removeEventListener("click", clique);
  }, [modelo]);

  useEffect(() => {
    if (!aberto) return;
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") setAberto(false); };
    document.addEventListener("keydown", tecla);
    const t = setTimeout(() => email.current?.focus(), 60);
    return () => { document.body.style.overflow = antes; document.removeEventListener("keydown", tecla); clearTimeout(t); };
  }, [aberto]);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!ok) { setErro("Marca a caixa para receberes a planta por email."); return; }
    setEstado("a enviar"); setErro("");
    const eventId = "lead_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    try {
      const r = await fetch("/api/planta", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, modelo, consentimento: true, eventId, origem: (() => {
          const q = new URLSearchParams(window.location.search);
          return [q.get("utm_campaign") || q.get("utm_source") || "", q.get("utm_content") || ""].filter(Boolean).join(":") || "organico";
        })() }),
      });
      const j = await r.json();
      if (!r.ok || !j.ok) { setErro(j.error || "Tenta outra vez."); setEstado(""); return; }
      try { (window as unknown as { fbq?: (...x: unknown[]) => void }).fbq?.("track", "Lead", { content_name: "planta-" + modelo }, { eventID: eventId }); } catch {}
      setFicheiro(j.ficheiro || ""); setEstado("feito");
    } catch { setErro("Sem ligação. Tenta outra vez."); setEstado(""); }
  }

  function verPacote() {
    setAberto(false);
    setTimeout(() => document.getElementById("pacote")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }

  if (!aberto) return null;
  return (
    <div className={m.popupFundo} onMouseDown={(e) => { if (e.target === e.currentTarget) setAberto(false); }}>
      <div className={m.popup} role="dialog" aria-modal="true" aria-label={titulo}>
        <button type="button" className={m.popupFechar} onClick={() => setAberto(false)} aria-label="Fechar">×</button>
        {estado === "feito" ? (
          <div className={m.feito}>
            <p className={m.feitoTit}>Pronto. A planta já vai a caminho do teu email.</p>
            <p className={m.popupTxt}>Se não aparecer em 2 minutos, vê na pasta de spam ou promoções. Também a podes descarregar já:</p>
            {ficheiro && <a className={m.btn} href={ficheiro} download>Descarregar a planta agora</a>}
            <p className={m.popupTxt}>A planta mostra a casa. Para a levares ao teu arquiteto, há o pacote técnico d{nome}, com os desenhos em DWG editável.</p>
            <button type="button" className={m.popupSec} onClick={verPacote}>Ver o pacote técnico</button>
          </div>
        ) : (
          <>
            <span className={m.kicker}>Grátis · planta d{nome}</span>
            <h2 className={m.popupTit}>{titulo}</h2>
            <form className={`${m.form} ${m.popupForm}`} onSubmit={enviar} noValidate>
              <label>O teu email
                <input ref={email} type="email" required autoComplete="email" inputMode="email" placeholder="nome@exemplo.pt" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
              </label>
              <label>Primeiro nome <span>(opcional)</span>
                <input type="text" autoComplete="given-name" value={f.nome} onChange={(e) => setF({ ...f, nome: e.target.value })} />
              </label>
              <label>WhatsApp <span>(opcional, se quiseres tirar dúvidas)</span>
                <input type="tel" autoComplete="tel" inputMode="tel" placeholder="912 345 678" value={f.whatsapp} onChange={(e) => setF({ ...f, whatsapp: e.target.value })} />
              </label>
              <input className={m.escondido} tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.site} onChange={(e) => setF({ ...f, site: e.target.value })} />
              <label className={m.check}>
                <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
                <span>Quero receber a planta e, nos próximos 5 dias, mais 3 emails da OBRASNET sobre este modelo. Posso sair quando quiser. <a href="/privacidade" target="_blank">Privacidade</a></span>
              </label>
              <button className={m.btn} type="submit" disabled={estado === "a enviar"}>{estado === "a enviar" ? "A enviar…" : "Enviar-me a planta grátis"}</button>
              {erro && <small className={m.erro}>{erro}</small>}
            </form>
          </>
        )}
      </div>
    </div>
  );
}

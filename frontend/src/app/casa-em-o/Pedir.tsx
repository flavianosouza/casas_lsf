"use client";
import { useEffect, useRef, useState } from "react";
import c from "./casao.module.css";

const CHAVE_ORIGEM = "origem_casa_em_o";

// De onde veio a pessoa (utm do link). Guarda-se neste separador, para não se perder se ela sair da página e voltar.
function lerOrigem() {
  const q = new URLSearchParams(window.location.search);
  const doLink = [q.get("utm_campaign") || q.get("utm_source") || "", q.get("utm_content") || ""].filter(Boolean).join(":");
  try {
    if (doLink) sessionStorage.setItem(CHAVE_ORIGEM, doLink);
    return doLink || sessionStorage.getItem(CHAVE_ORIGEM) || "organico";
  } catch { return doLink || "organico"; }
}

type Resultado = { enviado: boolean; novidades?: string };

export default function Pedir({ comNovidades }: { comNovidades: boolean }) {
  const [f, setF] = useState({ email: "", site: "", aceito: false, novidades: false });
  const [aEnviar, setAEnviar] = useState(false);
  const [erro, setErro] = useState("");
  const [feito, setFeito] = useState<Resultado | null>(null);
  const aviso = useRef<HTMLDivElement>(null);

  useEffect(() => { lerOrigem(); }, []);
  useEffect(() => { if (feito) { aviso.current?.focus({ preventScroll: true }); aviso.current?.scrollIntoView({ block: "center" }); } }, [feito]);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!f.email.trim()) { setErro("Escreve um email válido."); return; }
    if (!f.aceito) { setErro("Marca a caixa para receberes as plantas por email."); return; }
    setAEnviar(true); setErro("");
    const eventId = "lead_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    // Se o servidor falhar ou não responder, a pessoa descarrega as plantas aqui, com uma mensagem verdadeira.
    let r: Resultado = { enviado: false, novidades: f.novidades ? "falhou" : undefined };
    try {
      const resp = await fetch("/api/planta/casa-em-o", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: f.email, site: f.site, consentimento: true, novidades: f.novidades, eventId, origem: lerOrigem() }),
      });
      const j = await resp.json().catch(() => ({}));
      if (resp.status === 400) { setErro(j.error || "Escreve um email válido."); setAEnviar(false); return; }
      if (resp.ok && j.ok) {
        r = { enviado: j.enviado === true, novidades: j.novidades };
        try { (window as unknown as { fbq?: (...x: unknown[]) => void }).fbq?.("track", "Lead", { content_name: "planta-casa-em-o" }, { eventID: eventId }); } catch {}
      }
    } catch {}
    setAEnviar(false); setFeito(r);
  }

  if (feito) {
    return (
      <div className={c.ok} ref={aviso} tabIndex={-1} role="status">
        {feito.enviado
          ? <p><b>As plantas vão a caminho do teu email.</b> Se não chegarem em poucos minutos, vê no spam. Também as podes descarregar aqui.</p>
          : <p><b>Não conseguimos confirmar o envio do email.</b> Descarrega aqui as duas plantas.</p>}
        <p className={c.baixar}>
          <a href="/casa-em-o/planta-casa-em-o-portugal.jpg" download>Descarregar a planta de Portugal</a>
          <a href="/casa-em-o/planta-casa-em-o-brasil.jpg" download>Descarregar a planta do Brasil</a>
        </p>
        {feito.novidades === "falhou" && <p>Não conseguimos guardar o teu pedido de novidades. Se as quiseres, escreve para <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a>.</p>}
      </div>
    );
  }

  return (
    <form className={c.form} onSubmit={enviar} noValidate>
      <label className={c.campo}>O teu email
        <input type="email" name="email" required autoComplete="email" inputMode="email" aria-invalid={!!erro && !f.email.trim()} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      </label>
      <input className={c.escondido} name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.site} onChange={(e) => setF({ ...f, site: e.target.value })} />
      <label className={c.ck}>
        <input type="checkbox" name="aceito" checked={f.aceito} onChange={(e) => setF({ ...f, aceito: e.target.checked })} />
        <span>Aceito receber as plantas por email. <a href="/privacidade" target="_blank">Privacidade</a></span>
      </label>
      {comNovidades && (
        <label className={c.ck}>
          <input type="checkbox" name="novidades" checked={f.novidades} onChange={(e) => setF({ ...f, novidades: e.target.checked })} />
          <span>Quero também receber novidades sobre esta casa. Posso sair quando quiser.</span>
        </label>
      )}
      <button type="submit" className={c.btn} disabled={aEnviar}>{aEnviar ? "A enviar…" : "Receber as plantas grátis"}</button>
      {erro && <p className={c.erro} role="alert">{erro}</p>}
    </form>
  );
}

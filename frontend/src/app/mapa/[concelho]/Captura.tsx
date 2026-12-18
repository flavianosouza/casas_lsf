"use client";
import { useState } from "react";
import Image from "next/image";
import type { Concelho } from "@/lib/mapaFunil";
import ComprarCascais from "../../lotes-cascais/Comprar";
import ComprarSintra from "../../lotes-sintra/Comprar";
import ComprarSesimbra from "../../lotes-sesimbra/Comprar";
import ComprarVfx from "../../lotes-vila-franca-de-xira/Comprar";
import ComprarPalmela from "../../lotes-palmela/Comprar";
import m from "../mapa.module.css";

const COMPRAR = { cascais: ComprarCascais, sintra: ComprarSintra, sesimbra: ComprarSesimbra, "vila-franca-de-xira": ComprarVfx, palmela: ComprarPalmela };

export default function Captura({ concelho, nome, capa, perguntas }: { concelho: Concelho; nome: string; capa: string; perguntas: string[] }) {
  const [f, setF] = useState({ nome: "", email: "", whatsapp: "", site: "" });
  const [ok, setOk] = useState(false);
  const [estado, setEstado] = useState<"" | "a enviar" | "feito">("");
  const [erro, setErro] = useState("");
  const [ficheiro, setFicheiro] = useState("");
  const Comprar = COMPRAR[concelho];

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!ok) { setErro("Marca a caixa para receberes o mapa por email."); return; }
    setEstado("a enviar"); setErro("");
    const eventId = "lead_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    try {
      const r = await fetch("/api/mapa", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, concelho, consentimento: true, eventId, origem: (() => {
          const q = new URLSearchParams(window.location.search);
          return [q.get("utm_campaign") || q.get("utm_source") || "", q.get("utm_content") || ""].filter(Boolean).join(":") || "organico";
        })() }),
      });
      const j = await r.json();
      if (!r.ok || !j.ok) { setErro(j.error || "Tenta outra vez."); setEstado(""); return; }
      try { (window as unknown as { fbq?: (...x: unknown[]) => void }).fbq?.("track", "Lead", { content_name: "mapa-" + concelho }, { eventID: eventId }); } catch {}
      setFicheiro(j.ficheiro || ""); setEstado("feito");
    } catch { setErro("Sem ligação. Tenta outra vez."); setEstado(""); }
  }

  if (estado === "feito") {
    return (
      <div className={m.feito}>
        <p className={m.feitoTit}>Pronto. O mapa já vai a caminho do teu email.</p>
        <p>Se não aparecer em 2 minutos, vê na pasta de spam ou promoções. Também o podes descarregar já:</p>
        {ficheiro && <a className={m.btn} href={ficheiro} download>Descarregar o mapa agora</a>}
        <div className={m.oferta}>
          <Image src={capa} alt={`Capa do guia Lotes de ${nome}`} width={744} height={1053} className={m.capa} />
          <div>
            <p className={m.ofertaTit}>O mapa mostra a cor. O guia explica o que podes construir em cada uma.</p>
            <p>Antes de dares sinal em {nome}, pergunta:</p>
            <ul>{perguntas.map((q) => <li key={q}>{q}</li>)}</ul>
            <p>O guia dos lotes de {nome} traz as respostas, as 8 armadilhas e os documentos oficiais. Pagas com MB WAY, cartão ou Multibanco e descarregas logo.</p>
            <Comprar texto="Quero o guia por 19,99 €" cls={m.btn} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <form className={m.form} onSubmit={enviar} noValidate>
      <label>O teu email
        <input type="email" required autoComplete="email" inputMode="email" placeholder="nome@exemplo.pt" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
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
        <span>Quero receber o mapa e, nos próximos 5 dias, mais 3 emails da OBRASNET sobre comprar lote em {nome}. Posso sair quando quiser. <a href="/privacidade" target="_blank">Privacidade</a></span>
      </label>
      <button className={m.btn} type="submit" disabled={estado === "a enviar"}>{estado === "a enviar" ? "A enviar…" : "Enviar-me o mapa grátis"}</button>
      {erro && <small className={m.erro}>{erro}</small>}
    </form>
  );
}

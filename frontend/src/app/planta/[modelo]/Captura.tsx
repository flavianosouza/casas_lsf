"use client";
import { useState } from "react";
import Image from "next/image";
import type { ModeloPlanta } from "@/lib/plantaFunil";
import Oferta from "../../pacote-tecnico/Oferta";
import m from "../planta.module.css";

export default function Captura(props: {
  modelo: ModeloPlanta; nome: string; titulo: string; texto: string; img: string; w: number; h: number; alt: string; pacote: string; amostras: [string, string][];
}) {
  const { modelo, nome } = props;
  const [f, setF] = useState({ nome: "", email: "", whatsapp: "", site: "" });
  const [ok, setOk] = useState(false);
  const [estado, setEstado] = useState<"" | "a enviar" | "feito">("");
  const [erro, setErro] = useState("");
  const [ficheiro, setFicheiro] = useState("");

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
      window.scrollTo({ top: 0 });
    } catch { setErro("Sem ligação. Tenta outra vez."); setEstado(""); }
  }

  if (estado === "feito") {
    return (
      <>
        <section className={m.feitoTopo}>
          <div className={m.feito}>
            <p className={m.feitoTit}>Pronto. A planta já vai a caminho do teu email.</p>
            <p>Se não aparecer em 2 minutos, vê na pasta de spam ou promoções. Também a podes descarregar já:</p>
            {ficheiro && <a className={m.btn} href={ficheiro} download>Descarregar a planta agora</a>}
          </div>
        </section>
        <p className={m.ofertaTitulo}>A planta mostra a casa. Para a levares ao teu arquiteto, há o pacote técnico d{nome}:</p>
        <Oferta modelo={props.pacote} amostras={props.amostras} />
      </>
    );
  }

  return (
    <section className={m.hero}>
      <div className={m.txt}>
        <span className={m.kicker}>Grátis · planta d{nome}</span>
        <h1>{props.titulo}</h1>
        <p className={m.lead}>{props.texto}</p>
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
            <span>Quero receber a planta e, nos próximos 5 dias, mais 3 emails da OBRASNET sobre este modelo. Posso sair quando quiser. <a href="/privacidade" target="_blank">Privacidade</a></span>
          </label>
          <button className={m.btn} type="submit" disabled={estado === "a enviar"}>{estado === "a enviar" ? "A enviar…" : "Enviar-me a planta grátis"}</button>
          {erro && <small className={m.erro}>{erro}</small>}
        </form>
      </div>
      <figure className={m.img}>
        <Image src={props.img} alt={props.alt} width={props.w} height={props.h} priority sizes="(max-width: 900px) 100vw, 46vw" />
        <figcaption>Pré-visualização. A planta completa, em alta resolução, vai para o teu email.</figcaption>
      </figure>
    </section>
  );
}

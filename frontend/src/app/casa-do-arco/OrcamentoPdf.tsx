"use client";

import { useState } from "react";
import { trackLeadMeta } from "@/lib/analytics";
import s from "./arco.module.css";

const API_URL = process.env.NEXT_PUBLIC_API_URL;
const PDF = "/casa-do-arco/orcamento-casa-do-arco.pdf";

/** Orçamento em PDF: a pessoa deixa o nome e o telemóvel e descarrega logo. Se o registo falhar, o PDF é entregue na mesma. */
export default function OrcamentoPdf({ wa }: { wa: string }) {
  const [fase, setFase] = useState<"fechado" | "form" | "envio" | "pronto">("fechado");
  const [nome, setNome] = useState("");
  const [tel, setTel] = useState("");
  const [erro, setErro] = useState("");

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    const n = nome.trim(), t = tel.replace(/[^\d+]/g, "");
    if (n.length < 2) return setErro("Escreve o teu nome.");
    if (t.replace(/\D/g, "").length < 9) return setErro("Escreve um número de telemóvel válido.");
    setErro("");
    setFase("envio");
    const lead = {
      nome: n,
      telefone: t,
      origem: "pagina_casa_do_arco_pdf",
      interesse_tipo: "orcamento_pdf_casa_do_arco",
      mensagem: "Pediu o orçamento em PDF da Casa do Arco na página casaslsf.com/casa-do-arco",
    };
    try {
      await Promise.race([
        Promise.allSettled([
          fetch(`${API_URL}/api/leads/`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) }),
          fetch("/api/notify-lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) }),
        ]),
        new Promise((r) => setTimeout(r, 6000)),
      ]);
    } catch { /* o PDF é entregue na mesma */ }
    trackLeadMeta("orcamento_pdf_casa_do_arco");
    setFase("pronto");
    const a = document.createElement("a");
    a.href = PDF;
    a.download = "orcamento-casa-do-arco.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  if (fase === "fechado") {
    return (
      <button type="button" className={s.btnGhost} onClick={() => setFase("form")}>
        Receber o orçamento em PDF
      </button>
    );
  }

  if (fase === "pronto") {
    return (
      <div className={`${s.glass} ${s.pdfCaixa}`} role="status">
        <b>O PDF está a descarregar.</b>
        <p>Se não começou, <a href={PDF} download>toca aqui para o descarregar</a>. Dúvidas sobre o teu terreno? <a href={wa}>Fala connosco no WhatsApp</a>.</p>
      </div>
    );
  }

  return (
    <form className={`${s.glass} ${s.pdfCaixa}`} onSubmit={enviar} noValidate>
      <b>Orçamento completo em PDF</b>
      <p>Deixa o teu nome e o teu telemóvel e descarregas já o orçamento, capítulo a capítulo.</p>
      <div className={s.pdfCampos}>
        <label>
          <span>Nome</span>
          <input type="text" name="nome" autoComplete="name" value={nome} onChange={(e) => setNome(e.target.value)} required />
        </label>
        <label>
          <span>Telemóvel (WhatsApp)</span>
          <input type="tel" name="telefone" autoComplete="tel" inputMode="tel" placeholder="9XX XXX XXX" value={tel} onChange={(e) => setTel(e.target.value)} required />
        </label>
      </div>
      {erro && <p className={s.pdfErro} role="alert">{erro}</p>}
      <button type="submit" className={s.btnMain} disabled={fase === "envio"}>
        {fase === "envio" ? "A preparar o PDF…" : "Descarregar o orçamento em PDF"}
      </button>
      <small>Usamos o teu contacto só para falar contigo sobre esta casa. <a href="/privacidade">Política de privacidade</a>.</small>
    </form>
  );
}

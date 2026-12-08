"use client";

import { useState } from "react";
import s from "../render.module.css";

/** Formulário de envio do projeto, depois do pagamento. */
export default function EnviarForm({ sid }: { sid: string }) {
  const [fase, setFase] = useState<"form" | "envio" | "feito">("form");
  const [erro, setErro] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("s", sid);
    const fs = fd.getAll("projeto").filter((x) => x instanceof File && x.size > 0) as File[];
    if (!fs.length) return setErro("Junta pelo menos um PDF do projeto.");
    if (fs.reduce((a, f) => a + f.size, 0) > 25 * 1024 * 1024) return setErro("Os ficheiros passam de 25 MB. Envia só as plantas, alçados e cortes.");
    setErro(""); setFase("envio");
    try {
      const r = await fetch("/api/render-3d/pedido", { method: "POST", body: fd });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setErro(j.error || "Não foi possível enviar. Tenta de novo."); setFase("form"); return; }
      setFase("feito");
    } catch { setErro("Sem ligação. Tenta de novo."); setFase("form"); }
  }

  if (!sid) return <p className={s.lead}>Não encontrámos o pagamento. Se já pagaste, fala connosco no WhatsApp: +351 930 423 456.</p>;
  if (fase === "feito")
    return <div className={s.pacote}><h3>Recebido!</h3><p>Enviámos-te um email de confirmação. Antes do trabalho final recebes umas prévias para confirmares que a casa está certa.</p></div>;

  return (
    <form className={s.form} onSubmit={enviar}>
      <label>Projeto em PDF<input type="file" name="projeto" accept="application/pdf,image/*" multiple required /></label>
      <label>Estilo que preferes (opcional)<textarea name="estilo" rows={2} placeholder="Ex.: moderno, madeira clara, cozinha preta…" /></label>
      <label>Alguma nota para nós (opcional)<textarea name="notas" rows={3} placeholder="Ex.: a piscina ainda não está no projeto, quero ver a casa à noite…" /></label>
      <label className={s.check}><input type="checkbox" name="publicar" value="sim" /> Autorizo a OBRASNET a mostrar as imagens da minha casa no Instagram e no site.</label>
      {erro && <p className={s.erro}>{erro}</p>}
      <button className={s.btn} disabled={fase === "envio"}>{fase === "envio" ? "A enviar…" : "Enviar projeto"}</button>
    </form>
  );
}

"use client";

import { useState } from "react";
import s from "../render.module.css";
import { TEXTOS, type Lingua } from "../i18n";

/** Formulário de envio do projeto, depois do pagamento. */
export default function EnviarForm({ sid, l = "pt" }: { sid: string; l?: Lingua }) {
  const t = TEXTOS[l].enviar;
  const [fase, setFase] = useState<"form" | "envio" | "feito">("form");
  const [erro, setErro] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.set("s", sid);
    fd.set("l", l);
    const fs = fd.getAll("projeto").filter((x) => x instanceof File && x.size > 0) as File[];
    if (!fs.length) return setErro(t.erroPdf);
    if (fs.reduce((a, f) => a + f.size, 0) > 25 * 1024 * 1024) return setErro(t.erro25);
    setErro(""); setFase("envio");
    try {
      const r = await fetch("/api/render-3d/pedido", { method: "POST", body: fd });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setErro(l === "pt" ? j.error || t.erroEnvio : t.erroEnvio); setFase("form"); return; }
      setFase("feito");
    } catch { setErro(TEXTOS[l].semLigacao); setFase("form"); }
  }

  if (!sid) return <p className={s.lead}>{t.semPag}</p>;
  if (fase === "feito")
    return <div className={s.pacote}><h3>{t.recebido}</h3><p>{t.recebidoTxt}</p></div>;

  return (
    <form className={s.form} onSubmit={enviar}>
      <label>{t.pdf}<input type="file" name="projeto" accept="application/pdf,image/*" multiple required /></label>
      <label>{t.estilo}<textarea name="estilo" rows={2} placeholder={t.estiloPh} /></label>
      <label>{t.notas}<textarea name="notas" rows={3} placeholder={t.notasPh} /></label>
      <label className={s.check}><input type="checkbox" name="publicar" value="sim" /> {t.publicar}</label>
      {erro && <p className={s.erro}>{erro}</p>}
      <button className={s.btn} disabled={fase === "envio"}>{fase === "envio" ? t.aEnviar : t.botao}</button>
    </form>
  );
}

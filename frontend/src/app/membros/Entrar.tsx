"use client";
import { useState } from "react";
import s from "./membros.module.css";

// Entrada sem palavra-passe: a pessoa escreve o email da compra e recebe um link.
export default function Entrar({ aviso }: { aviso: "" | "link" | "vazio" }) {
  const [email, setEmail] = useState("");
  const [estado, setEstado] = useState<"" | "a-enviar" | "enviado" | "erro">("");
  async function pedir(ev: React.FormEvent) {
    ev.preventDefault();
    setEstado("a-enviar");
    try {
      const r = await fetch("/api/membros/entrar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      setEstado(r.ok ? "enviado" : "erro");
    } catch {
      setEstado("erro");
    }
  }
  return (
    <main className={s.pg}>
      <section className={s.entrar}>
        <span className={s.marca}>OBRASNET · ÁREA DE MEMBROS</span>
        <h1>Entra com o email da tua compra</h1>
        <p>Enviamos-te um link para entrares, sem palavra-passe. Lá dentro tens os teus cursos e guias, e vês tudo o que podes desbloquear.</p>
        {aviso === "link" && <p className={s.aviso}>Esse link já não é válido. Pede outro aqui em baixo.</p>}
        {aviso === "vazio" && <p className={s.aviso}>Não encontrámos compras com esse email. Experimenta o email que usaste no pagamento.</p>}
        {estado === "enviado" ? (
          <p className={s.ok}>Se houver compras com esse email, o link já seguiu. Vê a caixa de entrada e o spam. Vale durante 60 minutos.</p>
        ) : (
          <form className={s.form} onSubmit={pedir}>
            <label htmlFor="mb-email">Email</label>
            <input id="mb-email" type="email" required autoComplete="email" inputMode="email" placeholder="o-teu-email@exemplo.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="submit" className={s.btnPlay} disabled={estado === "a-enviar"}>{estado === "a-enviar" ? "A enviar…" : "Receber o link"}</button>
            {estado === "erro" && <p className={s.aviso}>Não deu para enviar. Confirma o email e tenta outra vez.</p>}
          </form>
        )}
        <small>Ainda não compraste nada? Vê os <a href="/lotes-sintra">guias dos lotes</a> ou o curso <a href="/construtora-com-ia">Construtora com IA</a>.</small>
      </section>
    </main>
  );
}

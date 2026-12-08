import type { Metadata } from "next";
import { Resend } from "resend";
import s from "../cia.module.css";
import { MODULOS, TOTAL_AULAS } from "../_conteudo/aulas";
import { alunoPago, boasVindasEnviadas, marcarBoasVindas } from "@/app/api/cia/sessao";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Construtora com IA — aulas", robots: { index: false, follow: false } };

async function boasVindas(email: string, nome: string, link: string) {
  const r = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: "OBRASNET · Construtora com IA <leads@casaslsf.com>",
    to: [email],
    replyTo: "orcamento@casaslsf.com",
    subject: "O teu acesso à Construtora com IA",
    html: `<p>Olá${nome ? " " + nome.split(" ")[0] : ""}!</p>
<p>Obrigado pela compra. Este é o teu link de acesso às aulas e ao kit de ferramentas. Guarda este email:</p>
<p><a href="${link}" style="display:inline-block;padding:12px 20px;background:#f07d17;color:#111;border-radius:10px;font-weight:700;text-decoration:none">Entrar nas aulas</a></p>
<p>Começa pelo módulo 0 (10 minutos) e descarrega o kit logo no início: vais usá-lo em todas as aulas.</p>
<p>Flaviano Souza<br>OBRASNET · casaslsf.com</p>`,
  });
  return !r.error;
}

export default async function Aulas({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const { s: sid = "" } = await searchParams;
  const al = await alunoPago(sid);
  if (!al) {
    return (
      <main className={s.page}><section className={s.bloco} style={{ paddingTop: "7rem" }}>
        <h2>Acesso não encontrado</h2>
        <p className={s.lead}>Usa o link do email de boas-vindas. Se pagaste e não o recebeste, escreve-nos para orcamento@casaslsf.com.</p>
      </section></main>
    );
  }
  const link = `https://casaslsf.com/construtora-com-ia/aulas?s=${encodeURIComponent(sid)}`;
  const email = al.customer_details?.email || "";
  if (email && !(await boasVindasEnviadas(al.payment_intent))) {
    try { if (await boasVindas(email, al.customer_details?.name || "", link)) await marcarBoasVindas(al.payment_intent); }
    catch (e) { console.error("cia email", (e as Error).name); }
  }
  return (
    <main className={s.page}>
      <section className={s.bloco} style={{ paddingTop: "6.5rem" }}>
        <span className={s.kicker}>Área de alunos</span>
        <h2>Construtora com IA</h2>
        <p className={s.lead}>{MODULOS.length} módulos · {TOTAL_AULAS} aulas · kit com 12 prompts mestre. O link desta página está no teu email: guarda-o.</p>
        <div className={s.ctas}><a className={s.btn} href={`/api/cia/kit?s=${encodeURIComponent(sid)}`}>Descarregar o kit (ZIP)</a></div>
        <nav className={s.indice}>
          {MODULOS.map((m, i) => (<a key={m.id} href={`#${m.id}`}><b>{i}</b>{m.titulo}</a>))}
        </nav>
      </section>
      {MODULOS.map((m, i) => (
        <section key={m.id} id={m.id} className={s.bloco}>
          <span className={s.kicker}>Módulo {i}</span>
          <h2>{m.titulo}</h2>
          <p className={s.nota} style={{ marginTop: 0 }}>{m.resumo}</p>
          <div className={s.faq}>
            {m.aulas.map((a, k) => (
              <details key={a.id} id={a.id} open={i === 0 && k === 0}>
                <summary>{i}.{k + 1} · {a.titulo} <small className={s.min}>{a.min} min</small></summary>
                <div className={s.aula} dangerouslySetInnerHTML={{ __html: a.corpo }} />
              </details>
            ))}
          </div>
        </section>
      ))}
      <footer className={s.rodape}>Dúvidas? <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a> · OBRASNET UNIP LDA</footer>
    </main>
  );
}

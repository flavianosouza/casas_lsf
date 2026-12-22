import type { Metadata } from "next";
import { Resend } from "resend";
import { linkMembrosDe, paragrafoMembros } from "@/app/api/membros/link";
import s from "../cia.module.css";
import type { Modulo } from "../_conteudo/aulas";
import { modulosEm } from "../_conteudo/traducoes";
import Plataforma from "./Plataforma";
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
${paragrafoMembros(linkMembrosDe(link))}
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
  const completo = al.metadata?.plano === "completo";
  // O módulo 6 só leva o texto das aulas a quem tem o plano Completo, em qualquer língua.
  const corta = (ms: Modulo[]) => ms.map((m) => (m.completo && !completo ? { ...m, bloqueado: true, aulas: m.aulas.map((a) => ({ ...a, corpo: "" })) } : m));
  const textos = { pt: corta(modulosEm("pt")), br: corta(modulosEm("br")), en: corta(modulosEm("en")) };
  const q = encodeURIComponent(sid);
  return <Plataforma textos={textos} kit={`/api/cia/kit?s=${q}`} kitCompleto={completo ? `/api/cia/kit?s=${q}&tipo=completo` : ""} nome={(al.customer_details?.name || "").split(" ")[0]} sid={sid} linguaInicial={al.metadata?.mercado === "br" ? "br" : "pt"} />;
}

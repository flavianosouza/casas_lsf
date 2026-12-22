import type { Metadata } from "next";
import { Resend } from "resend";
import { linkMembros, linkMembrosDe, paragrafoMembros } from "@/app/api/membros/link";
import s from "../guia.module.css";
import { sessaoPaga, pdfDoGuia, jaEnviado, marcarEnviado } from "@/app/api/guia/sessao";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Obrigado: o teu guia", robots: { index: false, follow: false } };

async function enviar(email: string, nome: string, link: string) {
  const pdf = await pdfDoGuia();
  const resend = new Resend(process.env.RESEND_API_KEY);
  const r = await resend.emails.send({
    from: "OBRASNET · Casas LSF <leads@casaslsf.com>",
    to: [email],
    replyTo: "orcamento@casaslsf.com",
    subject: "O teu guia: Como construir a tua casa LSF em Portugal sem ser enganado",
    html: `<p>Olá${nome ? " " + nome.split(" ")[0] : ""}!</p>
<p>Obrigado pela compra. O guia vai em anexo (PDF de 16 páginas). Também o podes descarregar aqui: <a href="${link}">descarregar o guia</a>.</p>
<p>Começa pelo capítulo 4: lá explico como pedir às Finanças 17% do IVA da empreitada, se construíres a tua habitação própria e permanente.</p>
<p>Se tiveres terreno em Lisboa ou na Margem Sul e quiseres falar connosco, responde a este email ou escreve no WhatsApp +351 930 423 456.</p>
${paragrafoMembros(linkMembrosDe(link))}
<p>Flaviano Souza<br>OBRASNET · casaslsf.com</p>`,
    attachments: pdf ? [{ filename: "Guia_Casa_LSF_OBRASNET.pdf", content: pdf }] : undefined,
  });
  return !r.error;
}

export default async function Obrigado({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const { s: sid = "" } = await searchParams;
  const ses = await sessaoPaga(sid);
  if (!ses) {
    return (
      <main className={s.page}><section className={s.bloco} style={{ paddingTop: "7rem" }}>
        <h2>Não encontrámos o pagamento</h2>
        <p className={s.lead}>Se pagaste e vês esta mensagem, escreve-nos para orcamento@casaslsf.com e enviamos o guia.</p>
      </section></main>
    );
  }
  const link = `https://casaslsf.com/api/guia/download?s=${encodeURIComponent(sid)}`;
  const email = ses.customer_details?.email || "";
  let enviado = await jaEnviado(ses.payment_intent);
  if (!enviado && email) {
    try {
      enviado = await enviar(email, ses.customer_details?.name || "", link);
      if (enviado) await marcarEnviado(ses.payment_intent);
    } catch (e) { console.error("guia email", (e as Error).name); }
  }
  return (
    <main className={s.page}>
      <section className={s.bloco} style={{ paddingTop: "7rem", textAlign: "center" }}>
        <span className={s.kicker}>Pagamento confirmado</span>
        <h2>O teu guia está pronto</h2>
        <p className={s.lead} style={{ margin: "0 auto 1.6rem" }}>
          {enviado ? <>Enviámos também uma cópia para <b>{email}</b>. Se não a vires, espreita o spam.</> : <>Descarrega-o já aqui. Guarda esta página: o botão funciona sempre.</>}
        </p>
        <a className={s.btn} href={link}>Descarregar o guia (PDF)</a>
        <p className={s.nota} style={{ marginTop: "1.4rem" }}>Começa pelo capítulo 4: como pedir de volta 17% do IVA da empreitada.</p>
        <p className={s.nota} style={{ marginTop: ".9rem" }}>
          Fica tudo guardado na tua <a href={linkMembros(sid)} style={{ color: "#f07d17", fontWeight: 700 }}>área de membros</a>, com os outros guias e projetos da OBRASNET.
        </p>
      </section>
    </main>
  );
}

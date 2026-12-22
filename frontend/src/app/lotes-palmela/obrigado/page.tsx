import type { Metadata } from "next";
import { Resend } from "resend";
import { linkMembros, linkMembrosDe, paragrafoMembros } from "@/app/api/membros/link";
import s from "../../guia-casa-lsf/guia.module.css";
import { sessaoPaga, pdfDoGuia, jaEnviado, marcarEnviado } from "@/app/api/lotes-palmela/sessao";
import Pixel from "./Pixel";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Obrigado: o teu guia dos terrenos de Palmela", robots: { index: false, follow: false } };

async function enviar(email: string, nome: string, linkPdf: string, linkZip: string) {
  const pdf = await pdfDoGuia();
  const resend = new Resend(process.env.RESEND_API_KEY);
  const r = await resend.emails.send({
    from: "OBRASNET · Casas LSF <leads@casaslsf.com>",
    to: [email],
    replyTo: "orcamento@casaslsf.com",
    subject: "O teu guia: Lotes de Palmela, o que tens de saber antes de dares sinal",
    html: `<p>Olá${nome ? " " + nome.split(" ")[0] : ""}!</p>
<p>Obrigado pela compra. O guia vai em anexo. Também o podes descarregar aqui: <a href="${linkPdf}">descarregar o guia (PDF)</a>.</p>
<p>Os documentos oficiais (o regulamento do PDM, Aviso n.º 19743/2026/2, as plantas de ordenamento em alta resolução, o ficheiro das zonas para o Google Earth e os 9 artigos marcados a amarelo) estão aqui: <a href="${linkZip}">descarregar o pacote (ZIP)</a>.</p>
<p>Começa pelo mapa das zonas: encontra a mancha onde cai o terreno que estás a ver e lê o código impresso em cima dela. Depois vai ao capítulo dessa zona, confirma a área mínima e faz a conta da frente de rua. Antes de dares qualquer sinal, faz as perguntas por escrito e, se o terreno te interessar mesmo, usa o modelo do pedido de informação prévia.</p>
<p>Se já tens terreno em Lisboa ou na Margem Sul e queres saber que casa lá cabe, responde a este email ou escreve no WhatsApp +351 930 423 456.</p>
${paragrafoMembros(linkMembrosDe(linkPdf))}
<p>Flaviano Souza<br>OBRASNET · casaslsf.com</p>`,
    attachments: pdf ? [{ filename: "Guia_Lotes_Palmela_OBRASNET.pdf", content: pdf }] : undefined,
  });
  return !r.error;
}

export default async function Obrigado({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const { s: sid = "" } = await searchParams;
  const ses = await sessaoPaga(sid);
  if (!ses) {
    return (
      <main className={s.page}><section className={s.bloco} style={{ paddingTop: "7rem" }}>
        <h2>Ainda não encontrámos o pagamento</h2>
        <p className={s.lead}>Se acabaste de pagar por MB WAY, recarrega esta página daqui a um minuto. Se pagaste e continuas a ver esta mensagem, escreve-nos para orcamento@casaslsf.com e enviamos tudo.</p>
      </section></main>
    );
  }
  const base = `https://casaslsf.com/api/lotes-palmela/download?s=${encodeURIComponent(sid)}`;
  const linkPdf = `${base}&f=pdf`;
  const linkZip = `${base}&f=zip`;
  const email = ses.customer_details?.email || "";
  let enviado = await jaEnviado(ses.payment_intent);
  if (!enviado && email) {
    try {
      enviado = await enviar(email, ses.customer_details?.name || "", linkPdf, linkZip);
      if (enviado) await marcarEnviado(ses.payment_intent);
    } catch (e) { console.error("lotes vfx email", (e as Error).name); }
  }
  return (
    <main className={s.page}>
      <Pixel id={sid} />
      <section className={s.bloco} style={{ paddingTop: "7rem", textAlign: "center" }}>
        <span className={s.kicker}>Pagamento confirmado</span>
        <h2>O teu guia está pronto</h2>
        <p className={s.lead} style={{ margin: "0 auto 1.6rem" }}>
          {enviado ? <>Enviámos também uma cópia para <b>{email}</b>. Se não a vires, espreita o spam.</> : <>Descarrega-o já aqui. Guarda esta página: os botões funcionam sempre.</>}
        </p>
        <div className={s.ctas} style={{ justifyContent: "center" }}>
          <a className={s.btn} href={linkPdf}>Descarregar o guia (PDF)</a>
          <a className={s.btnGhost} href={linkZip}>Documentos oficiais e mapa (ZIP, 11 MB)</a>
        </div>
        <p className={s.nota} style={{ marginTop: "1.4rem" }}>Começa pelo mapa das zonas: encontra a mancha do teu terreno e lê o código impresso em cima dela.</p>
        <p className={s.nota} style={{ marginTop: ".9rem" }}>
          Fica tudo guardado na tua <a href={linkMembros(sid)} style={{ color: "#f07d17", fontWeight: 700 }}>área de membros</a>, com os outros guias e projetos da OBRASNET.
        </p>
      </section>
    </main>
  );
}

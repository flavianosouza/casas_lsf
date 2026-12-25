import type { Metadata } from "next";
import { Resend } from "resend";
import { linkMembros, linkMembrosDe, paragrafoMembros } from "@/app/api/membros/link";
import s from "../../guia-casa-lsf/guia.module.css";
import { sessaoPaga, sessaoPendente, jaEnviado, marcarEnviado } from "@/app/api/pacote-tecnico/sessao";
import type { Modelo } from "../modelos";
import Pixel from "./Pixel";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Obrigado: o teu pacote técnico", robots: { index: false, follow: false } };

async function enviar(email: string, nome: string, m: Modelo, link: string) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const r = await resend.emails.send({
    from: "OBRASNET · Casas LSF <leads@casaslsf.com>",
    to: [email],
    replyTo: "orcamento@casaslsf.com",
    subject: `O teu pacote técnico: ${m.nome} em DWG editável`,
    html: `<p>Olá${nome ? " " + nome.split(" ")[0] : ""}!</p>
<p>Obrigado pela compra. O pacote técnico da ${m.nome} (${m.tipo}) está aqui: <a href="${link}">descarregar o pacote (ZIP, ${m.tamanho})</a>. O link funciona sempre que precisares.</p>
<p>Dentro tens os desenhos em DWG e DXF editáveis (${m.desenhos}), ${m.resumo || "os mesmos desenhos em PDF, o mapa de quantidades em Excel, o mapa de materiais, a memória descritiva e o caderno de encargos"}. Começa pela folha <b>00_APRESENTACAO</b>.</p>
<p>Como usar: entrega os ficheiros ao teu arquiteto, que adapta a casa ao teu terreno e às regras da tua câmara e assina o projeto. Com o mapa de quantidades, pedes orçamentos a várias construtoras e comparas artigo a artigo.</p>
<p>Se o teu terreno é na Grande Lisboa ou na Margem Sul e queres que seja a OBRASNET a orçamentar ou a construir, responde a este email ou escreve no WhatsApp +351 930 423 456.</p>
${paragrafoMembros(linkMembrosDe(link))}
<p>Flaviano Souza<br>OBRASNET · casaslsf.com</p>`,
  });
  return !r.error;
}

export default async function Obrigado({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const { s: sid = "" } = await searchParams;
  const p = await sessaoPaga(sid);
  if (!p && (await sessaoPendente(sid))) {
    return (
      <main className={s.page}>
        <meta httpEquiv="refresh" content="8" />
        <section className={s.bloco} style={{ paddingTop: "7rem", textAlign: "center" }}>
          <h2>Estamos à espera da confirmação do pagamento</h2>
          <p className={s.lead} style={{ margin: "0 auto" }}>Se pagaste por Pix ou MB WAY, a confirmação demora uns segundos. Esta página atualiza sozinha e o botão para descarregar aparece aqui.</p>
        </section>
      </main>
    );
  }
  if (!p) {
    return (
      <main className={s.page}><section className={s.bloco} style={{ paddingTop: "7rem" }}>
        <h2>Ainda não encontrámos o pagamento</h2>
        <p className={s.lead}>Se acabaste de pagar, recarrega esta página daqui a um minuto. Se pagaste e continuas a ver esta mensagem, escreve-nos para orcamento@casaslsf.com e enviamos tudo.</p>
      </section></main>
    );
  }
  const { ses, modelo } = p;
  const link = `https://casaslsf.com/api/pacote-tecnico/download?s=${encodeURIComponent(sid)}`;
  const email = ses.customer_details?.email || "";
  let enviado = await jaEnviado(ses.payment_intent);
  if (!enviado && email) {
    try {
      enviado = await enviar(email, ses.customer_details?.name || "", modelo, link);
      if (enviado) await marcarEnviado(ses.payment_intent);
    } catch (e) { console.error("pacote email", (e as Error).name); }
  }
  return (
    <main className={s.page}>
      <Pixel id={sid} valor={(ses.amount_total || 0) / 100} moeda={String(ses.currency || "eur").toUpperCase()} modelo={modelo.id} />
      <section className={s.bloco} style={{ paddingTop: "7rem", textAlign: "center" }}>
        <span className={s.kicker}>Pagamento confirmado</span>
        <h2>O pacote técnico da {modelo.nome} está pronto</h2>
        <p className={s.lead} style={{ margin: "0 auto 1.6rem" }}>
          {enviado ? <>Enviámos também o link para <b>{email}</b>. Se não o vires, espreita o spam.</> : <>Descarrega-o já aqui. Guarda esta página: o botão funciona sempre.</>}
        </p>
        <div className={s.ctas} style={{ justifyContent: "center" }}>
          <a className={s.btn} href={link}>Descarregar o pacote (ZIP, {modelo.tamanho})</a>
        </div>
        <p className={s.nota} style={{ marginTop: "1.4rem" }}>Começa pela folha 00_APRESENTACAO. Os desenhos em DWG estão na pasta 01; o mapa de quantidades em Excel, na pasta 04.</p>
        <p className={s.nota} style={{ marginTop: ".9rem" }}>
          Fica tudo guardado na tua <a href={linkMembros(sid)} style={{ color: "#f07d17", fontWeight: 700 }}>área de membros</a>, com os outros guias e projetos da OBRASNET.
        </p>
      </section>
    </main>
  );
}

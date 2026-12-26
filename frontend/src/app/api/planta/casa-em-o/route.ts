import { NextRequest, NextResponse, after } from "next/server";
import { Resend } from "resend";
import { enviarCapi, dadosDoPedido } from "@/lib/metaCapi";
import { emailPlantasCasaEmO, NOVIDADES_LIGADAS, PAGINA_CASA_EM_O, PROPRIEDADE_NOVIDADES } from "@/lib/plantaCasaEmO";

// Pedido das plantas grátis da Casa em O (modo "só planta"). Um email, sem mais nenhum agendado.
// Responde sempre se o email saiu ou não: se não saiu (limite diário do Resend, falha, demora), a página deixa descarregar na mesma.
const emailOk = (e: string) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i.test(e);
const limpo = (v: unknown, fora: RegExp, max: number) => String(v || "").replace(fora, "").slice(0, max);
const ESPERA_MS = 8000;

type Resposta = { error?: { name?: string; message: string } | null; data?: unknown };

// Corre um pedido ao Resend sem deixar a pessoa à espera para sempre. Nunca rebenta: uma falha volta em "error".
async function pede(etapa: string, pedido: Promise<Resposta>): Promise<Resposta> {
  let relogio: ReturnType<typeof setTimeout> | undefined;
  try {
    const r = await Promise.race([
      pedido,
      new Promise<Resposta>((ok) => { relogio = setTimeout(() => ok({ error: { name: "demora", message: "sem resposta a tempo" } }), ESPERA_MS); }),
    ]);
    if (r.error && !(etapa === "procurar contacto" && r.error.name === "not_found")) console.error("planta casa-em-o:", etapa, r.error.name || "", r.error.message);
    return r;
  } catch (e) {
    console.error("planta casa-em-o:", etapa, (e as Error).message);
    return { error: { name: "falha", message: (e as Error).message } };
  } finally { clearTimeout(relogio); }
}

// Guarda o sim às novidades. Procura primeiro: criar por cima de um contacto que já existe podia reativar quem saiu.
async function guardaNovidades(resend: Resend, email: string, origem: string): Promise<boolean> {
  const sim = { [PROPRIEDADE_NOVIDADES]: new Date().toISOString() };
  const achado = await pede("procurar contacto", resend.contacts.get({ email }));
  if (!achado.error && achado.data) {
    // Quem já saiu fica como está. A página diz que não guardou e dá o email para a pessoa escrever.
    if ((achado.data as { unsubscribed?: boolean }).unsubscribed !== false) return false;
    return !(await pede("contacto existente", resend.contacts.update({ email, properties: sim }))).error;
  }
  if (achado.error?.name !== "not_found") return false; // sem certeza de que não existe, não cria
  return !(await pede("contacto novo", resend.contacts.create({ email, unsubscribed: false, properties: { ...sim, origem: "planta:" + origem } }))).error;
}

export async function POST(req: NextRequest) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Pedido inválido" }, { status: 400 }); }
  if (!b || typeof b !== "object") return NextResponse.json({ error: "Pedido inválido" }, { status: 400 });
  if (b.site) return NextResponse.json({ ok: true, enviado: true }); // campo escondido: robôs
  const email = String(b.email || "").trim().toLowerCase().slice(0, 254);
  const origem = limpo(b.origem, /[^A-Za-z0-9_:\-]/g, 80) || "organico";
  const eventId = limpo(b.eventId, /[^A-Za-z0-9_]/g, 40);
  const querNovidades = NOVIDADES_LIGADAS && b.novidades === true;
  if (!emailOk(email)) return NextResponse.json({ error: "Escreve um email válido." }, { status: 400 });
  if (b.consentimento !== true) return NextResponse.json({ error: "Marca a caixa para receberes as plantas por email." }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  const resend = key ? new Resend(key) : null;
  if (!resend) console.error("planta casa-em-o: envio sem chave");

  let enviado = false;
  let novidades: "guardadas" | "falhou" | undefined;
  if (resend) {
    const m = emailPlantasCasaEmO(email);
    enviado = !(await pede("email", resend.emails.send({
      from: "OBRASNET <leads@casaslsf.com>",
      to: email,
      replyTo: "orcamento@casaslsf.com",
      subject: m.assunto,
      html: m.html,
      text: m.texto,
      // A origem do link fica na etiqueta do email: quem não quer novidades não fica nos contactos.
      tags: [{ name: "funil", value: "so_planta" }, { name: "modelo", value: "casa_em_o" }, { name: "origem", value: origem.replace(/:/g, "__") }],
    }))).error;
  }
  // Só quem marcou a caixa das novidades fica nos contactos, com a data do sim.
  if (querNovidades) novidades = resend && (await guardaNovidades(resend, email, origem)) ? "guardadas" : "falhou";

  if (eventId) {
    const pedido = dadosDoPedido(req.headers);
    after(() => enviarCapi({ nome: "Lead", eventId, url: PAGINA_CASA_EM_O, conteudo: "planta-casa-em-o", email, ...pedido }));
  }
  return NextResponse.json({ ok: true, enviado, novidades });
}

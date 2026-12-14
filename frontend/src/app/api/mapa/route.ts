import { NextRequest, NextResponse, after } from "next/server";
import { Resend } from "resend";
import { enviarCapi, dadosDoPedido } from "@/lib/metaCapi";
import { CONCELHOS, ehConcelho, mensagens, quando, MARCA_ASSUNTO, SEGMENTO_MAPA } from "@/lib/mapaFunil";

// Recebe o pedido do mapa grátis: envia o mapa na hora, agenda os 3 emails seguintes,
// guarda o contacto no Resend e avisa a Meta (Lead). Sem aviso no Telegram: não é lead quente.
const emailOk = (e: string) => /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i.test(e);

export async function POST(req: NextRequest) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Pedido inválido" }, { status: 400 }); }
  if (b.site) return NextResponse.json({ ok: true }); // campo escondido: robôs
  const concelho = String(b.concelho || "");
  const email = String(b.email || "").trim().toLowerCase().slice(0, 254);
  const nome = String(b.nome || "").trim().replace(/[<>]/g, "").slice(0, 60);
  const whats = String(b.whatsapp || "").replace(/[^0-9+ ]/g, "").trim().slice(0, 20);
  const origem = String(b.origem || "organico").replace(/[^A-Za-z0-9_:\-]/g, "").slice(0, 80) || "organico";
  const eventId = String(b.eventId || "").replace(/[^A-Za-z0-9_]/g, "").slice(0, 40);
  if (!ehConcelho(concelho)) return NextResponse.json({ error: "Concelho desconhecido" }, { status: 400 });
  if (!emailOk(email)) return NextResponse.json({ error: "Escreve um email válido." }, { status: 400 });
  if (b.consentimento !== true) return NextResponse.json({ error: "Marca a caixa para receberes o mapa por email." }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "Envio indisponível. Tenta mais tarde." }, { status: 503 });
  const resend = new Resend(key);
  const msgs = mensagens(concelho, nome.split(" ")[0] || "", email);

  const primeiro = await resend.emails.send({
    from: "Flaviano · OBRASNET <leads@casaslsf.com>",
    to: email,
    replyTo: "orcamento@casaslsf.com",
    subject: msgs[0].assunto,
    html: msgs[0].html,
    tags: [{ name: "funil", value: "mapa" }, { name: "concelho", value: concelho.replace(/-/g, "_") }],
  });
  if (primeiro.error) {
    console.error("mapa: envio", primeiro.error.message);
    return NextResponse.json({ error: "Não conseguimos enviar o email. Confirma o endereço." }, { status: 502 });
  }

  const d = CONCELHOS[concelho];
  const url = `https://casaslsf.com/mapa/${concelho}`;
  const pedido = dadosDoPedido(req.headers);
  after(async () => {
    for (const m of msgs.slice(1)) {
      const r = await resend.emails.send({
        from: "Flaviano · OBRASNET <leads@casaslsf.com>",
        to: email,
        replyTo: "orcamento@casaslsf.com",
        subject: m.assunto + MARCA_ASSUNTO,
        html: m.html,
        scheduledAt: quando(m.dia),
        tags: [{ name: "funil", value: "mapa" }, { name: "concelho", value: concelho.replace(/-/g, "_") }, { name: "dia", value: String(m.dia) }],
      }).catch((e) => ({ error: { message: (e as Error).message } }));
      if ("error" in r && r.error) console.error("mapa: agendar", m.dia, r.error.message);
    }
    // Contacto no Resend com o concelho e a origem (funil do mapa: origem começa por "mapa:").
    const props = { concelho, origem: "mapa:" + origem };
    const c = await resend.contacts.create({ email, firstName: nome || undefined, unsubscribed: false, properties: props, segments: [{ id: SEGMENTO_MAPA }] }).catch((e) => ({ error: { message: (e as Error).message } }));
    if ("error" in c && c.error) {
      await resend.contacts.update({ email, unsubscribed: false, properties: props, ...(nome ? { firstName: nome } : {}) }).catch((e) => console.error("mapa: contacto", (e as Error).message));
      await resend.contacts.segments.add({ email, segmentId: SEGMENTO_MAPA }).catch(() => {});
    }
    if (eventId) {
      await enviarCapi({ nome: "Lead", eventId, url, conteudo: "mapa-" + concelho, email, telefone: whats || null, ...pedido });
    }
  });

  return NextResponse.json({ ok: true, ficheiro: d.ficheiro });
}

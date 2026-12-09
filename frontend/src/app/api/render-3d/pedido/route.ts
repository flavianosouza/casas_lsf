import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { PACOTES } from "@/app/render-3d/pacotes";
import { TEXTOS, lingua } from "@/app/render-3d/i18n";

// Recebe o PDF do projeto de quem já pagou e envia-o por email à OBRASNET (com o anexo) e uma confirmação ao cliente.
// Só aceita pedidos com uma sessão do Stripe paga.
const MAX = 25 * 1024 * 1024;

async function sessao(id: string) {
  const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` },
    cache: "no-store",
  });
  return r.ok ? r.json() : null;
}

const esc = (t: string) => t.replace(/[<>&"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c] as string));

export async function POST(req: NextRequest) {
  const fd = await req.formData();
  const sid = String(fd.get("s") || "");
  const s = sid.startsWith("cs_") ? await sessao(sid) : null;
  if (!s || s.payment_status !== "paid" || s.metadata?.servico !== "render-3d")
    return NextResponse.json({ error: "Pagamento não encontrado" }, { status: 402 });

  const ficheiros = fd.getAll("projeto").filter((x): x is File => x instanceof File && x.size > 0);
  if (!ficheiros.length) return NextResponse.json({ error: "Junta o PDF do projeto" }, { status: 400 });
  const total = ficheiros.reduce((a, f) => a + f.size, 0);
  if (total > MAX) return NextResponse.json({ error: "Os ficheiros passam de 25 MB. Envia só as plantas, alçados e cortes." }, { status: 413 });

  const estilo = esc(String(fd.get("estilo") || "").slice(0, 1500));
  const notas = esc(String(fd.get("notas") || "").slice(0, 3000));
  const publicar = fd.get("publicar") === "sim";
  const p = PACOTES.find((x) => x.id === s.metadata?.pacote);
  const nome = esc(s.customer_details?.name || "");
  const email = s.customer_details?.email || "";
  const tel = esc(s.customer_details?.phone || "");
  const valor = `${(s.amount_total / 100).toFixed(2)} ${String(s.currency).toUpperCase()}`;

  const anexos = await Promise.all(
    ficheiros.map(async (f) => ({ filename: f.name.replace(/[^\w.\- ]/g, "_"), content: Buffer.from(await f.arrayBuffer()) })),
  );
  const resend = new Resend(process.env.RESEND_API_KEY);
  const linha = (k: string, v: string) => `<tr><td style="padding:6px 12px 6px 0;color:#888">${k}</td><td style="padding:6px 0">${v}</td></tr>`;
  const r1 = await resend.emails.send({
    from: "Casas LSF <leads@casaslsf.com>",
    to: ["orcamento@casaslsf.com"],
    replyTo: email || undefined,
    subject: `PEDIDO 3D PAGO: ${p?.nome || "?"} — ${nome || email}`,
    html: `<h2>Novo pedido de 3D (pago)</h2><table>${[
      linha("Pacote", `${p?.nome} · entrega em ${p?.prazo}`),
      linha("Língua do cliente", lingua(s.metadata?.lingua).toUpperCase()),
      linha("Pago", valor),
      linha("Nome", nome), linha("Email", esc(email)), linha("Telefone", tel),
      linha("Estilo", estilo || "—"), linha("Notas", notas || "—"),
      linha("Pode publicar", publicar ? "SIM, autorizou" : "NÃO"),
      linha("Sessão Stripe", esc(sid)),
    ].join("")}</table>`,
    attachments: anexos,
  });
  if (r1.error) {
    console.error("render-3d pedido email", r1.error);
    return NextResponse.json({ error: "Não conseguimos receber os ficheiros. Tenta de novo ou envia pelo WhatsApp." }, { status: 502 });
  }
  const l = lingua(s.metadata?.lingua || String(fd.get("l") || ""));
  const tx = TEXTOS[l];
  const tp = p ? tx.pacotes[p.id] : null;
  if (email)
    await resend.emails.send({
      from: "Casas LSF <leads@casaslsf.com>",
      to: [email],
      subject: tx.email.assunto,
      html: `<p>${tx.email.ola}${nome ? " " + nome : ""},</p><p>${tx.email.corpo(tp?.nome || "", tp?.prazo || "")}</p><p>${tx.email.falta}</p><p>OBRASNET · casaslsf.com</p>`,
    });
  return NextResponse.json({ ok: true });
}

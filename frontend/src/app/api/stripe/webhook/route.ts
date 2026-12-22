import { NextRequest, NextResponse, after } from "next/server";
import { linkMembros } from "@/app/api/membros/link";
import { createHmac, timingSafeEqual } from "crypto";
import { Resend } from "resend";
import { enviarCapi } from "@/lib/metaCapi";
import { cancelarFunil } from "@/lib/mapaFunil";
import { MARCA_PLANTA } from "@/lib/plantaFunil";

// Avisos automáticos do Stripe (webhook), para todos os produtos do casaslsf.com:
// 1) checkout.session.async_payment_succeeded — pagamentos que só se confirmam depois
//    (Multibanco, débito SEPA): manda ao cliente o link da página de entrega, que agora já está paga.
// 2) checkout.session.expired — pagamento abandonado com recuperação ligada: manda um email
//    com o link para acabar a compra, só a quem deu email e aceitou comunicações.
// Segredo do webhook: STRIPE_WEBHOOK_SECRET. Emails pelo Resend (RESEND_API_KEY).

type Sessao = {
  id: string;
  payment_status?: string;
  payment_intent?: string | null;
  success_url?: string;
  amount_total?: number;
  currency?: string;
  metadata?: Record<string, string>;
  customer_details?: { email?: string | null; name?: string | null; phone?: string | null; address?: { country?: string | null } | null } | null;
  consent?: { promotions?: string | null } | null;
  after_expiration?: { recovery?: { url?: string | null } | null } | null;
  locale?: string | null;
};

function assinaturaValida(corpo: string, cabecalho: string | null, segredo: string): boolean {
  if (!cabecalho) return false;
  const partes = Object.fromEntries(cabecalho.split(",").map((p) => p.split("=") as [string, string]));
  const t = partes["t"];
  const assinaturas = cabecalho.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!t || !assinaturas.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 600) return false;
  const esperado = createHmac("sha256", segredo).update(`${t}.${corpo}`).digest("hex");
  return assinaturas.some((a) => a.length === esperado.length && timingSafeEqual(Buffer.from(a), Buffer.from(esperado)));
}

const NOMES: Record<string, string> = {
  "lotes-sesimbra": "o guia dos lotes de Sesimbra",
  "lotes-sintra": "o guia dos lotes de Sintra",
  "lotes-cascais": "o guia dos lotes de Cascais",
  "lotes-vila-franca-de-xira": "o guia dos lotes de Vila Franca de Xira",
  "guia-casa-lsf": "o Guia Casa LSF",
  "construtora-ia": "o curso Construtora com IA",
  "pacote-tecnico": "o pacote técnico de arquitetura",
  "render-3d": "a tua casa em 3D",
};

function produto(s: Sessao): string {
  const m = s.metadata || {};
  return NOMES[m.produto || m.servico || ""] || "a tua compra";
}

const esc = (x: string) => x.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] as string));

function email(titulo: string, texto: string, botao: string, link: string, extra = "") {
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#333">
<div style="background:#1B2A4A;color:#fff;padding:18px 22px;font-weight:bold;font-size:18px">OBRASNET · Casas LSF</div>
<div style="padding:22px"><h2 style="color:#1B2A4A;margin-top:0">${esc(titulo)}</h2><p style="line-height:1.5">${texto}</p>
<p style="margin:26px 0"><a href="${esc(link)}" style="background:#F5A623;color:#1B2A4A;font-weight:bold;padding:13px 22px;border-radius:6px;text-decoration:none">${esc(botao)}</a></p>
${extra}
<p style="font-size:13px;color:#777">Dúvidas? Responde a este email ou escreve-nos no WhatsApp: +351 930 423 456.</p></div></div>`;
}

// Linha sobre a área de membros nos emails de pagamento confirmado.
const membros = (sid: string) =>
  `<p style="line-height:1.5">Tudo o que compras fica guardado na tua área de membros: <a href="${esc(linkMembros(sid))}">abrir a área de membros</a>.</p>`;

// A página de entrega marca o pagamento (metadata *_enviado = 1) quando já mandou o produto.
async function jaEntregue(pi?: string | null): Promise<boolean> {
  if (!pi || !process.env.STRIPE_SECRET_KEY) return false;
  try {
    const r = await fetch(`https://api.stripe.com/v1/payment_intents/${encodeURIComponent(pi)}`, { headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` }, cache: "no-store" });
    const j = await r.json();
    return Object.entries(j?.metadata || {}).some(([k, v]) => k.endsWith("enviado") && v === "1");
  } catch { return false; }
}


// Aviso de venda no Telegram do Flaviano (workflow n8n "LSF - Notify Human", texto simples).
const AVISO_URL = process.env.NOTIFY_HUMAN_URL || "https://n8n.lsfbuilderpro.com/webhook/notify-human";
const METODOS: Record<string, string> = { card: "Cartão", mb_way: "MB WAY", multibanco: "Multibanco", link: "Link (Stripe)", paypal: "PayPal", revolut_pay: "Revolut Pay", ideal: "iDEAL", eps: "EPS", bancontact: "Bancontact", sepa_debit: "Débito SEPA", klarna: "Klarna", pix: "PIX", apple_pay: "Apple Pay", google_pay: "Google Pay" };
async function stripeGet(path: string) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  try {
    const r = await fetch(`https://api.stripe.com/v1/${path}`, { headers: { Authorization: `Bearer ${key}` }, cache: "no-store" });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}
// O nó do Telegram no n8n usa Markdown: escapar _ * ` [ para emails, links e nomes de anúncios não partirem a mensagem.
const md = (x: string) => x.replace(/([_*`\[])/g, "\\$1");
async function enviarAviso(msg: string) {
  await fetch(AVISO_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: md(msg) }) });
}
async function avisoVenda(s: Sessao) {
  try {
    const m = s.metadata || {};
    const itens = await stripeGet(`checkout/sessions/${encodeURIComponent(s.id)}/line_items?limit=5`);
    const nomeProduto = (itens?.data || []).map((i: { description?: string }) => i.description).filter(Boolean).join(" + ") || produto(s);
    let metodo = "";
    const pi = typeof s.payment_intent === "string" ? s.payment_intent : "";
    if (pi) {
      const p = await stripeGet(`payment_intents/${encodeURIComponent(pi)}?expand[]=latest_charge`);
      const det = p?.latest_charge?.payment_method_details;
      const tipo = det?.card?.wallet?.type || det?.type || "";
      metodo = METODOS[tipo] || tipo;
      if (det?.card?.brand) metodo += ` (${String(det.card.brand).toUpperCase()} …${det.card.last4 || ""})`;
    }
    const cd = s.customer_details || {};
    const valor = ((s.amount_total || 0) / 100).toLocaleString("pt-PT", { minimumFractionDigits: 2 }) + " " + String(s.currency || "eur").toUpperCase();
    const origem = m.origem ? m.origem.replace(/^guias_lotes:/, "anúncio guias dos lotes → ").replace(/^render3d_c1:/, "anúncio Render 3D → ").replace(/^ig_dm/, "DM do Instagram") : "orgânico / sem anúncio";
    const extra = [m.modelo && `Modelo: ${m.modelo}`, m.pacote && `Pacote: ${m.pacote}`, m.plano && `Plano: ${m.plano}`, m.mercado && `Mercado: ${m.mercado}`].filter(Boolean).join("\n");
    const hora = new Date().toLocaleString("pt-PT", { timeZone: "Europe/Lisbon", dateStyle: "short", timeStyle: "short" });
    const msg = [
      `💰 VENDA FEITA: ${valor}`,
      ``,
      `📦 Produto: ${nomeProduto}`,
      extra,
      `👤 Cliente: ${cd.name || "(sem nome)"}`,
      `✉️ Email: ${cd.email || "-"}`,
      `📞 Telefone: ${cd.phone || "-"}`,
      `🌍 País: ${cd.address?.country || "-"}`,
      `💳 Pagamento: ${metodo || "-"}`,
      `📣 Origem: ${origem}`,
      `🕒 ${hora}`,
      pi ? `🔗 https://dashboard.stripe.com/payments/${pi}` : "",
    ].filter((l, i) => i === 1 || l !== "").join("\n");
    await enviarAviso(msg);
  } catch (e) { console.error("aviso venda", (e as Error).message); }
}


// Lead quente: abriu o pagamento e não pagou (a sessão expirou). Só avisa se o Stripe tiver email ou telefone.
async function avisoAbandono(s: Sessao) {
  try {
    const cd = s.customer_details || {};
    if (!cd.email && !cd.phone) return;
    const m = s.metadata || {};
    const itens = await stripeGet(`checkout/sessions/${encodeURIComponent(s.id)}/line_items?limit=5`);
    const nomeProduto = (itens?.data || []).map((i: { description?: string }) => i.description).filter(Boolean).join(" + ") || produto(s);
    const valor = ((s.amount_total || 0) / 100).toLocaleString("pt-PT", { minimumFractionDigits: 2 }) + " " + String(s.currency || "eur").toUpperCase();
    const origem = m.origem ? m.origem.replace(/^guias_lotes:/, "anúncio guias dos lotes → ").replace(/^render3d_c1:/, "anúncio Render 3D → ").replace(/^ig_dm/, "DM do Instagram") : "orgânico / sem anúncio";
    const msg = [
      `🔥 LEAD QUENTE: abriu o pagamento e não pagou`,
      ``,
      `📦 Produto: ${nomeProduto} (${valor})`,
      `👤 Nome: ${cd.name || "-"}`,
      `✉️ Email: ${cd.email || "-"}`,
      `📞 Telefone: ${cd.phone || "-"}`,
      `📣 Origem: ${origem}`,
      s.after_expiration?.recovery?.url ? `🔁 Link para acabar a compra: ${s.after_expiration.recovery.url}` : "",
    ].filter((l, i) => i === 1 || l !== "").join("\n");
    await enviarAviso(msg);
  } catch (e) { console.error("aviso abandono", (e as Error).message); }
}

export const maxDuration = 300;

export async function POST(req: NextRequest) {
  const segredo = process.env.STRIPE_WEBHOOK_SECRET;
  const corpo = await req.text();
  if (!segredo || !assinaturaValida(corpo, req.headers.get("stripe-signature"), segredo)) {
    return NextResponse.json({ error: "assinatura" }, { status: 400 });
  }
  let ev: { type: string; data: { object: Sessao } };
  try { ev = JSON.parse(corpo); } catch { return NextResponse.json({ error: "json" }, { status: 400 }); }
  const s = ev.data?.object;
  const para = s?.customer_details?.email || "";
  const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

  try {
    // Pagamento imediato concluído: se a pessoa não chegou a abrir a página de entrega
    // (fechou o separador, perdeu a ligação), manda-lhe o link. Espera 2 min para a página ter tempo de entregar primeiro.
    if (ev.type === "checkout.session.completed" && s && s.payment_status === "paid") {
      // Responde já ao Stripe e faz o resto depois (o Stripe repete o aviso se a resposta demorar).
      after(async () => {
      await avisoVenda(s);
      // Comprou um guia dos lotes: para a sequência de emails do mapa grátis.
      if ((s.metadata?.produto || "").startsWith("lotes-") && para) await cancelarFunil(para).catch(() => 0);
      // Comprou o pacote técnico: para a sequência de emails da planta grátis.
      if (s.metadata?.produto === "pacote-tecnico" && para) await cancelarFunil(para, [MARCA_PLANTA]).catch(() => 0);
      // Compra na Meta pelo servidor, para todos os produtos (o event_id é o id da sessão, igual ao do pixel na página de obrigado).
      await enviarCapi({
        nome: "Purchase", eventId: s.id, url: (s.success_url || "https://casaslsf.com").replace("{CHECKOUT_SESSION_ID}", s.id),
        valor: (s.amount_total || 0) / 100, moeda: s.currency || "eur", conteudo: s.metadata?.produto || s.metadata?.servico || "",
        email: para, telefone: s.customer_details?.phone, pais: s.customer_details?.address?.country,
      });
      await new Promise((r) => setTimeout(r, 120000));
      if (!(await jaEntregue(s.payment_intent))) {
        const link = (s.success_url || "https://casaslsf.com").replace("{CHECKOUT_SESSION_ID}", s.id);
        if (resend && para) {
          await resend.emails.send({
            from: "OBRASNET · Casas LSF <leads@casaslsf.com>",
            to: para,
            replyTo: "orcamento@casaslsf.com",
            subject: "A tua compra — " + produto(s),
            html: email("Obrigado pela tua compra", `O pagamento está confirmado. Se ainda não recebeste ${esc(produto(s))}, carrega no botão abaixo.`, "Aceder agora", link, membros(s.id)),
          }).catch((e) => console.error("stripe webhook completed", (e as Error).message));
        }
      }
      });
    }

    if (ev.type === "checkout.session.async_payment_succeeded" && s) {
      after(async () => { await avisoVenda(s); if ((s.metadata?.produto || "").startsWith("lotes-") && para) await cancelarFunil(para).catch(() => 0); if (s.metadata?.produto === "pacote-tecnico" && para) await cancelarFunil(para, [MARCA_PLANTA]).catch(() => 0); });
      const link = (s.success_url || "https://casaslsf.com").replace("{CHECKOUT_SESSION_ID}", s.id);
      if (resend && para) {
        await resend.emails.send({
          from: "OBRASNET · Casas LSF <leads@casaslsf.com>",
          to: para,
          replyTo: "orcamento@casaslsf.com",
          subject: "Pagamento confirmado — " + produto(s),
          html: email("Pagamento confirmado", `Recebemos o teu pagamento. Já podes aceder a ${esc(produto(s))} no link abaixo.`, "Aceder agora", link, membros(s.id)),
        });
      }
      await enviarCapi({
        nome: "Purchase", eventId: s.id, url: link, valor: (s.amount_total || 0) / 100, moeda: s.currency || "eur",
        conteudo: s.metadata?.produto || s.metadata?.servico || "", email: para, telefone: s.customer_details?.phone, pais: s.customer_details?.address?.country,
      });
    }

    if (ev.type === "checkout.session.expired" && s) {
      after(() => avisoAbandono(s));
      const link = s.after_expiration?.recovery?.url;
      if (resend && para && link && s.consent?.promotions === "opt_in") {
        await resend.emails.send({
          from: "OBRASNET · Casas LSF <leads@casaslsf.com>",
          to: para,
          replyTo: "orcamento@casaslsf.com",
          subject: "Ficou a meio: " + produto(s),
          html: email(
            "O teu pagamento ficou a meio",
            `Vimos que começaste a comprar ${esc(produto(s))} e não chegaste ao fim. Guardámos tudo: carrega no botão para terminar em 1 minuto (cartão, MB WAY, Multibanco e outros).`,
            "Terminar a compra",
            link,
          ),
        });
      }
    }
  } catch (e) {
    console.error("stripe webhook", ev.type, (e as Error).message);
  }
  return NextResponse.json({ ok: true });
}

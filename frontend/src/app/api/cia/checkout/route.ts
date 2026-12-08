import { NextRequest, NextResponse } from "next/server";

// Checkout do curso Construtora com IA: 97 € em Portugal, R$ 497 no Brasil (Pix e cartão).
const PRECO = { pt: { moeda: "eur", valor: 9700 }, br: { moeda: "brl", valor: 49700 } } as const;

export async function POST(req: NextRequest) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({ error: "Pagamento indisponível" }, { status: 503 });
  let body: { moeda?: string } = {};
  try { body = await req.json(); } catch {}
  const m = body.moeda === "br" ? "br" : "pt";
  const base = "https://casaslsf.com";
  const f = new URLSearchParams();
  f.set("mode", "payment");
  f.set("line_items[0][quantity]", "1");
  f.set("line_items[0][price_data][currency]", PRECO[m].moeda);
  f.set("line_items[0][price_data][unit_amount]", String(PRECO[m].valor));
  f.set("line_items[0][price_data][product_data][name]", "Construtora com IA — curso + kit de ferramentas");
  f.set("line_items[0][price_data][product_data][description]", "Acesso imediato às aulas e ao kit de prompts, por email.");
  f.set("metadata[produto]", "construtora-ia");
  f.set("metadata[mercado]", m);
  f.set("customer_creation", "always");
  f.set("locale", m === "br" ? "pt-BR" : "pt");
  f.set("success_url", `${base}/construtora-com-ia/aulas?s={CHECKOUT_SESSION_ID}`);
  f.set("cancel_url", `${base}/construtora-com-ia#comprar`);
  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: f.toString(),
  });
  const j = await r.json();
  if (!r.ok || !j.url) {
    console.error("cia checkout", r.status, j?.error?.message);
    return NextResponse.json({ error: "Não foi possível abrir o pagamento" }, { status: 502 });
  }
  return NextResponse.json({ url: j.url });
}

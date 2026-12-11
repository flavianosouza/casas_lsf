import { NextRequest, NextResponse } from "next/server";

// Checkout do curso Construtora com IA: Essencial 47 € / R$ 197; Completo 97 € / R$ 397 (Pix e cartão).
const PRECO = {
  essencial: { pt: { moeda: "eur", valor: 4700 }, br: { moeda: "brl", valor: 19700 } },
  completo: { pt: { moeda: "eur", valor: 9700 }, br: { moeda: "brl", valor: 39700 } },
} as const;

export async function POST(req: NextRequest) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({ error: "Pagamento indisponível" }, { status: 503 });
  let body: { moeda?: string; plano?: string } = {};
  try { body = await req.json(); } catch {}
  const m = body.moeda === "br" ? "br" : "pt";
  const pl = body.plano === "completo" ? "completo" : "essencial";
  const P = PRECO[pl][m];
  const base = "https://casaslsf.com";
  const f = new URLSearchParams();
  f.set("mode", "payment");
  f.set("line_items[0][quantity]", "1");
  f.set("line_items[0][price_data][currency]", P.moeda);
  f.set("line_items[0][price_data][unit_amount]", String(P.valor));
  f.set("line_items[0][price_data][product_data][name]", pl === "completo" ? "Construtora com IA — Completo (curso + kit + módulo 6: n8n e avatar)" : "Construtora com IA — Essencial (curso + kit de prompts)");
  f.set("line_items[0][price_data][product_data][description]", "Acesso imediato às aulas e ao kit de prompts, por email.");
  f.set("metadata[produto]", "construtora-ia");
  f.set("metadata[mercado]", m);
  f.set("metadata[plano]", pl);
  f.set("customer_creation", "always");
  f.set("locale", m === "br" ? "pt-BR" : "pt");
  f.set("expires_at", String(Math.floor(Date.now() / 1000) + 3 * 3600));
  f.set("after_expiration[recovery][enabled]", "true");
  f.set("consent_collection[promotions]", "auto");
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

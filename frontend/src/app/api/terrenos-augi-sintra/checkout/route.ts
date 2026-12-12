import { NextRequest, NextResponse } from "next/server";
import { PRODUTO, PRECO_CENT } from "../sessao";

// Sessão de pagamento do Stripe para o guia "Terrenos nas AUGI de Sintra". Sem SDK; a chave fica só no servidor.
export async function POST(req: NextRequest) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({ error: "Pagamento indisponível" }, { status: 503 });
  const base = "https://casaslsf.com";
  let origem = "";
  try { origem = String((await req.json())?.origem || "").slice(0, 60); } catch {}
  const f = new URLSearchParams();
  f.set("mode", "payment");
  f.set("line_items[0][quantity]", "1");
  f.set("line_items[0][price_data][currency]", "eur");
  f.set("line_items[0][price_data][unit_amount]", String(PRECO_CENT));
  f.set("line_items[0][price_data][product_data][name]", "Terrenos nas AUGI de Sintra: lote a lote");
  f.set("line_items[0][price_data][product_data][description]", "Guia em PDF (16 páginas), mapas lote a lote, tabelas e os 77 terrenos à venda dentro de AUGI. Descarregas logo a seguir ao pagamento.");
  f.set("metadata[produto]", PRODUTO);
  if (origem) f.set("metadata[origem]", origem);
  f.set("customer_creation", "always");
  // Só meios com confirmação no momento: o guia entrega-se na página de obrigado (Multibanco ficaria sem entrega).
  f.set("payment_method_types[0]", "card");
  f.set("payment_method_types[1]", "mb_way");
  f.set("locale", "pt");
  f.set("success_url", `${base}/terrenos-augi-sintra/obrigado?s={CHECKOUT_SESSION_ID}`);
  f.set("cancel_url", `${base}/terrenos-augi-sintra#comprar`);
  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: f.toString(),
  });
  const j = await r.json();
  if (!r.ok || !j.url) {
    console.error("augi sintra checkout", r.status, j?.error?.message);
    return NextResponse.json({ error: "Não foi possível abrir o pagamento" }, { status: 502 });
  }
  return NextResponse.json({ url: j.url });
}

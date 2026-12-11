import { NextRequest, NextResponse } from "next/server";
import { PRODUTO } from "../sessao";

// Sessão de pagamento do Stripe para o guia "Lotes de Vila Franca de Xira" (19,99 €). Sem SDK; a chave fica só no servidor.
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
  f.set("line_items[0][price_data][unit_amount]", "1999");
  f.set("line_items[0][price_data][product_data][name]", "Lotes de Vila Franca de Xira: o guia antes de dares sinal");
  f.set("line_items[0][price_data][product_data][description]", "Guia em PDF (14 páginas), mapa das zonas do PDM e das zonas inundáveis de Vila Franca de Xira e documentos oficiais. Descarregas logo a seguir ao pagamento.");
  f.set("metadata[produto]", PRODUTO);
  if (origem) f.set("metadata[origem]", origem);
  f.set("customer_creation", "always");
  // Só meios com confirmação no momento: o guia entrega-se na página de obrigado (Multibanco ficaria sem entrega).
  f.set("payment_method_types[0]", "card");
  f.set("payment_method_types[1]", "mb_way");
  f.set("locale", "pt");
  f.set("custom_text[submit][message]", "Recebes o guia em PDF no teu email logo a seguir ao pagamento, e podes descarregá-lo na página seguinte. Pagamento seguro pelo Stripe.");
  f.set("expires_at", String(Math.floor(Date.now() / 1000) + 3 * 3600));
  f.set("after_expiration[recovery][enabled]", "true");
  f.set("consent_collection[promotions]", "auto");
  f.set("success_url", `${base}/lotes-vila-franca-de-xira/obrigado?s={CHECKOUT_SESSION_ID}`);
  f.set("cancel_url", `${base}/lotes-vila-franca-de-xira#comprar`);
  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: f.toString(),
  });
  const j = await r.json();
  if (!r.ok || !j.url) {
    console.error("lotes vfx checkout", r.status, j?.error?.message);
    return NextResponse.json({ error: "Não foi possível abrir o pagamento" }, { status: 502 });
  }
  return NextResponse.json({ url: j.url });
}

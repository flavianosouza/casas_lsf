import { NextResponse } from "next/server";

// Sessão de pagamento do Stripe para o Guia Casa LSF (27 €). Sem SDK; a chave fica só no servidor.
export async function POST() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({ error: "Pagamento indisponível" }, { status: 503 });
  const base = "https://casaslsf.com";
  const f = new URLSearchParams();
  f.set("mode", "payment");
  f.set("line_items[0][quantity]", "1");
  f.set("line_items[0][price_data][currency]", "eur");
  f.set("line_items[0][price_data][unit_amount]", "2700");
  f.set("line_items[0][price_data][product_data][name]", "Guia: Como construir a tua casa LSF em Portugal sem ser enganado");
  f.set("line_items[0][price_data][product_data][description]", "PDF de 16 páginas, enviado por email logo a seguir ao pagamento.");
  f.set("metadata[produto]", "guia-casa-lsf");
  f.set("customer_creation", "always");
  f.set("locale", "pt");
  f.set("custom_text[submit][message]", "Recebes o Guia Casa LSF em PDF no teu email logo a seguir ao pagamento, e podes descarregá-lo na página seguinte. Pagamento seguro pelo Stripe.");
  f.set("expires_at", String(Math.floor(Date.now() / 1000) + 3 * 3600));
  f.set("after_expiration[recovery][enabled]", "true");
  f.set("consent_collection[promotions]", "auto");
  f.set("success_url", `${base}/guia-casa-lsf/obrigado?s={CHECKOUT_SESSION_ID}`);
  f.set("cancel_url", `${base}/guia-casa-lsf#comprar`);
  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: f.toString(),
  });
  const j = await r.json();
  if (!r.ok || !j.url) {
    console.error("guia checkout", r.status, j?.error?.message);
    return NextResponse.json({ error: "Não foi possível abrir o pagamento" }, { status: 502 });
  }
  return NextResponse.json({ url: j.url });
}

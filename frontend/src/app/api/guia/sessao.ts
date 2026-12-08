// Funções partilhadas do Guia: confirmar o pagamento no Stripe e ir buscar o PDF (guardado num endereço privado do servidor).
export type Sessao = { id: string; payment_status: string; payment_intent?: string; metadata?: Record<string, string>; customer_details?: { email?: string; name?: string } };

export async function sessaoPaga(id: string): Promise<Sessao | null> {
  if (!id.startsWith("cs_") || !process.env.STRIPE_SECRET_KEY) return null;
  const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` },
    cache: "no-store",
  });
  if (!r.ok) return null;
  const s: Sessao = await r.json();
  return s.payment_status === "paid" && s.metadata?.produto === "guia-casa-lsf" ? s : null;
}

export async function pdfDoGuia(): Promise<Buffer | null> {
  const u = process.env.GUIA_PDF_URL;
  if (!u) return null;
  const r = await fetch(u, { cache: "no-store" });
  return r.ok ? Buffer.from(await r.arrayBuffer()) : null;
}

// Marca o envio do email no pagamento, para não reenviar quando a pessoa recarrega a página.
export async function marcarEnviado(pi?: string) {
  if (!pi) return;
  await fetch(`https://api.stripe.com/v1/payment_intents/${encodeURIComponent(pi)}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: "metadata[guia_enviado]=1",
  });
}

export async function jaEnviado(pi?: string) {
  if (!pi) return false;
  const r = await fetch(`https://api.stripe.com/v1/payment_intents/${encodeURIComponent(pi)}`, {
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` },
    cache: "no-store",
  });
  if (!r.ok) return false;
  const j = await r.json();
  return j?.metadata?.guia_enviado === "1";
}

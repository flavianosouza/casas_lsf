// Guia "Terrenos nas AUGI de Sintra": confirmar o pagamento no Stripe e ir buscar os ficheiros (endereços privados do servidor).
export type Sessao = { id: string; payment_status: string; payment_intent?: string; metadata?: Record<string, string>; customer_details?: { email?: string; name?: string } };

export const PRODUTO = "terrenos-augi-sintra";
// Preço sugerido: decisão do Flaviano. Mudar só aqui (cêntimos e texto).
export const PRECO_CENT = 4900;
export const PRECO = "49 €";

export async function sessaoPaga(id: string): Promise<Sessao | null> {
  if (!id.startsWith("cs_") || !process.env.STRIPE_SECRET_KEY) return null;
  const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` },
    cache: "no-store",
  });
  if (!r.ok) return null;
  const s: Sessao = await r.json();
  return s.payment_status === "paid" && s.metadata?.produto === PRODUTO ? s : null;
}

export function urlFicheiro(f: "pdf" | "zip"): string | undefined {
  return f === "zip" ? process.env.AUGI_SIN_ZIP_URL : process.env.AUGI_SIN_PDF_URL;
}

export async function pdfDoGuia(): Promise<Buffer | null> {
  const u = urlFicheiro("pdf");
  if (!u) return null;
  const r = await fetch(u, { cache: "no-store" });
  return r.ok ? Buffer.from(await r.arrayBuffer()) : null;
}

const stripe = (path: string, body?: string) =>
  fetch(`https://api.stripe.com/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, "Content-Type": "application/x-www-form-urlencoded" },
    body,
    cache: "no-store",
  });

// Marca o envio do email no pagamento, para não reenviar quando a pessoa recarrega a página.
export async function marcarEnviado(pi?: string) {
  if (pi) await stripe(`payment_intents/${encodeURIComponent(pi)}`, "metadata[augi_enviado]=1");
}

export async function jaEnviado(pi?: string) {
  if (!pi) return false;
  const r = await stripe(`payment_intents/${encodeURIComponent(pi)}`);
  if (!r.ok) return false;
  const j = await r.json();
  return j?.metadata?.augi_enviado === "1";
}

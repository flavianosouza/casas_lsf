// Pacote técnico: confirmar o pagamento no Stripe e ir buscar o ZIP (pasta privada do servidor).
import { PRODUTO, MODELOS, type Modelo } from "@/app/pacote-tecnico/modelos";

export type Sessao = {
  id: string; payment_status: string; payment_intent?: string; amount_total?: number; currency?: string;
  metadata?: Record<string, string>; customer_details?: { email?: string; name?: string };
};

export async function sessaoPaga(id: string): Promise<{ ses: Sessao; modelo: Modelo } | null> {
  if (!id.startsWith("cs_") || !process.env.STRIPE_SECRET_KEY) return null;
  const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` },
    cache: "no-store",
  });
  if (!r.ok) return null;
  const s: Sessao = await r.json();
  const modelo = MODELOS[s.metadata?.modelo || ""];
  return s.payment_status === "paid" && s.metadata?.produto === PRODUTO && modelo ? { ses: s, modelo } : null;
}

// Sessão do pacote já submetida mas ainda sem pagamento confirmado (ex.: Pix ou MB WAY a confirmar).
export async function sessaoPendente(id: string): Promise<boolean> {
  if (!id.startsWith("cs_") || !process.env.STRIPE_SECRET_KEY) return false;
  const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}` },
    cache: "no-store",
  });
  if (!r.ok) return false;
  const s = await r.json();
  return s?.metadata?.produto === PRODUTO && s?.status === "complete" && s?.payment_status !== "paid";
}

export function urlZip(m: Modelo): string | undefined {
  const b = process.env.PACOTE_TEC_BASE_URL;
  return b ? b.replace(/\/?$/, "/") + m.ficheiro : undefined;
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
  if (pi) await stripe(`payment_intents/${encodeURIComponent(pi)}`, "metadata[pacote_enviado]=1");
}

export async function jaEnviado(pi?: string) {
  if (!pi) return false;
  const r = await stripe(`payment_intents/${encodeURIComponent(pi)}`);
  if (!r.ok) return false;
  const j = await r.json();
  return j?.metadata?.pacote_enviado === "1";
}

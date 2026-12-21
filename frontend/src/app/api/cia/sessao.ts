// Construtora com IA: confirmar o pagamento no Stripe, ir buscar o kit (endereço privado) e marcar o email de boas-vindas.
export type Sessao = { id: string; payment_status: string; payment_intent?: string; metadata?: Record<string, string>; customer_details?: { email?: string; name?: string } };
const SK = () => process.env.STRIPE_SECRET_KEY || "";

export async function alunoPago(id: string): Promise<Sessao | null> {
  const adm = process.env.CIA_ADMIN_TOKEN;
  if (adm && adm.length >= 24 && id === adm) return { payment_status: "paid", metadata: { produto: "construtora-ia", plano: "completo" }, customer_details: { name: "Flaviano", email: "" }, payment_intent: "" } as unknown as Sessao;
  if (!id.startsWith("cs_") || !SK()) return null;
  const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(id)}`, { headers: { Authorization: `Bearer ${SK()}` }, cache: "no-store" });
  if (!r.ok) return null;
  const s: Sessao = await r.json();
  return s.payment_status === "paid" && s.metadata?.produto === "construtora-ia" ? s : null;
}

export async function kitZip(completo = false): Promise<Buffer | null> {
  const u = completo ? process.env.CIA_KIT_COMPLETO_URL : process.env.CIA_KIT_URL;
  if (!u) return null;
  const r = await fetch(u, { cache: "no-store" });
  return r.ok ? Buffer.from(await r.arrayBuffer()) : null;
}

// Kit de prompts traduzido (br ou en), guardado ao lado do kit original no servidor privado.
export async function kitZipLingua(l: "br" | "en"): Promise<Buffer | null> {
  const base = (process.env.CIA_KIT_URL || "").replace(/[^/]+$/, "");
  if (!base) return null;
  const r = await fetch(`${base}kit_cia_${l}.zip`, { cache: "no-store" });
  return r.ok ? Buffer.from(await r.arrayBuffer()) : null;
}

async function pi(id: string, body?: string) {
  const r = await fetch(`https://api.stripe.com/v1/payment_intents/${encodeURIComponent(id)}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${SK()}`, ...(body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}) },
    body, cache: "no-store",
  });
  return r.ok ? r.json() : null;
}
export async function boasVindasEnviadas(id?: string) { return id ? (await pi(id))?.metadata?.cia_email === "1" : false; }
export async function marcarBoasVindas(id?: string) { if (id) await pi(id, "metadata[cia_email]=1"); }

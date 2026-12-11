import { createHash } from "crypto";

// API de Conversões da Meta: o servidor avisa a Meta dos eventos, além do pixel no navegador
// (bloqueadores de anúncios e iPhones cortam parte dos eventos do navegador).
// O mesmo event_id do navegador evita contar o evento duas vezes.
// Chave só no servidor: META_CAPI_TOKEN. Sem chave, não faz nada.
const PIXEL = "209600556259611";

const h = (v?: string | null) => (v ? createHash("sha256").update(v.trim().toLowerCase()).digest("hex") : undefined);

export type CapiEvento = {
  nome: "InitiateCheckout" | "Purchase" | "Lead";
  eventId: string;
  url: string;
  valor?: number;
  moeda?: string;
  conteudo?: string;
  ip?: string | null;
  ua?: string | null;
  fbp?: string | null;
  fbc?: string | null;
  email?: string | null;
  telefone?: string | null;
  pais?: string | null;
};

export async function enviarCapi(e: CapiEvento): Promise<void> {
  const token = process.env.META_CAPI_TOKEN;
  if (!token) return;
  const user_data: Record<string, unknown> = {};
  if (e.ip) user_data.client_ip_address = e.ip;
  if (e.ua) user_data.client_user_agent = e.ua;
  if (e.fbp) user_data.fbp = e.fbp;
  if (e.fbc) user_data.fbc = e.fbc;
  if (e.email) user_data.em = [h(e.email)];
  if (e.telefone) user_data.ph = [h(e.telefone.replace(/[^0-9]/g, ""))];
  if (e.pais) user_data.country = [h(e.pais)];
  const custom_data: Record<string, unknown> = {};
  if (e.valor !== undefined) custom_data.value = e.valor;
  if (e.moeda) custom_data.currency = e.moeda.toUpperCase();
  if (e.conteudo) custom_data.content_name = e.conteudo;
  const body = {
    data: [{
      event_name: e.nome,
      event_time: Math.floor(Date.now() / 1000),
      event_id: e.eventId,
      event_source_url: e.url,
      action_source: "website",
      user_data,
      custom_data,
    }],
  };
  try {
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 4000);
    const r = await fetch(`https://graph.facebook.com/v24.0/${PIXEL}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: ctl.signal,
    });
    clearTimeout(t);
    if (!r.ok) console.error("meta capi", e.nome, r.status, (await r.text()).slice(0, 200));
  } catch (err) {
    console.error("meta capi", e.nome, (err as Error).name);
  }
}

/** Lê do pedido o IP, o navegador e os cookies _fbp/_fbc do pixel. */
export function dadosDoPedido(headers: Headers) {
  const ck = headers.get("cookie") || "";
  const cookie = (n: string) => ck.split(/;\s*/).find((x) => x.startsWith(n + "="))?.slice(n.length + 1) || null;
  return {
    ip: (headers.get("cf-connecting-ip") || headers.get("x-forwarded-for") || "").split(",")[0].trim() || null,
    ua: headers.get("user-agent"),
    fbp: cookie("_fbp"),
    fbc: cookie("_fbc"),
  };
}

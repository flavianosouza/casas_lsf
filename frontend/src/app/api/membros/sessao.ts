// Área de membros: quem é a pessoa (cookie assinado, sem palavra-passe) e o que comprou
// (sessões pagas do Stripe com o mesmo email). Sem base de dados: o Stripe é a fonte.
import { createHmac, timingSafeEqual } from "crypto";

export const COOKIE = "mb";
export const ADMIN = "#admin"; // não é um email válido: só entra pelo token de administração
export type Compra = { produto: string; sid: string; modelo?: string; plano?: string; br?: boolean; nome?: string };

const SK = () => process.env.STRIPE_SECRET_KEY || "";
// A chave das assinaturas deriva da chave do Stripe: não precisa de variável nova no servidor.
const chave = () => createHmac("sha256", SK()).update("membros-v1").digest();
const assina = (corpo: string) => createHmac("sha256", chave()).update(corpo).digest("base64url");

export const emailValido = (e: string) => e.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

export function criarToken(email: string, minutos: number): string {
  const corpo = Buffer.from(JSON.stringify({ e: email, x: Math.floor(Date.now() / 1000) + minutos * 60 })).toString("base64url");
  return `${corpo}.${assina(corpo)}`;
}

export function lerToken(t: string | undefined | null): string | null {
  if (!t || !SK()) return null;
  const [corpo, ass] = t.split(".");
  if (!corpo || !ass) return null;
  const a = Buffer.from(ass);
  const b = Buffer.from(assina(corpo));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const j = JSON.parse(Buffer.from(corpo, "base64url").toString());
    return typeof j.e === "string" && typeof j.x === "number" && j.x > Date.now() / 1000 ? j.e : null;
  } catch {
    return null;
  }
}

type SessaoStripe = {
  id: string;
  payment_status?: string;
  currency?: string;
  metadata?: Record<string, string>;
  customer_details?: { email?: string; name?: string };
};

const stripe = (caminho: string) =>
  fetch(`https://api.stripe.com/v1/${caminho}`, { headers: { Authorization: `Bearer ${SK()}` }, cache: "no-store" });

// Email de quem pagou uma sessão (entrada pelo link de uma compra antiga).
export async function emailDaSessao(sid: string): Promise<string | null> {
  if (!sid.startsWith("cs_") || !SK()) return null;
  const r = await stripe(`checkout/sessions/${encodeURIComponent(sid)}`);
  if (!r.ok) return null;
  const s: SessaoStripe = await r.json();
  const e = s.customer_details?.email || "";
  return s.payment_status === "paid" && emailValido(e) ? e : null;
}

// Lê sessões concluídas do Stripe (até `paginas` x 100). Com `filtro`, o Stripe devolve só as desse email,
// escrito exatamente assim; sem filtro devolve todas, e `aceita` escolhe as que interessam.
async function sessoesPagas(filtro: string, paginas: number, aceita: (s: SessaoStripe) => boolean): Promise<Compra[]> {
  const compras: Compra[] = [];
  let depois = "";
  for (let pagina = 0; pagina < paginas; pagina++) {
    const q = new URLSearchParams({ status: "complete", limit: "100" });
    if (filtro) q.set("customer_details[email]", filtro);
    if (depois) q.set("starting_after", depois);
    const r = await stripe(`checkout/sessions?${q.toString()}`);
    if (!r.ok) break;
    const j: { data?: SessaoStripe[]; has_more?: boolean } = await r.json();
    const lista = j.data || [];
    for (const s of lista) {
      if (s.payment_status !== "paid" || !aceita(s)) continue;
      const m = s.metadata || {};
      const produto = m.produto || m.servico || "";
      if (!produto) continue;
      compras.push({
        produto,
        sid: s.id,
        modelo: m.modelo,
        plano: m.plano,
        br: m.mercado === "br" || (m.pais || "").toUpperCase() === "BR" || s.currency === "brl",
        nome: s.customer_details?.name || "",
      });
    }
    if (!j.has_more || !lista.length) break;
    depois = lista[lista.length - 1].id;
  }
  return compras;
}

// Compras de um email, sem olhar a maiúsculas. O Stripe guarda o email como a pessoa o escreveu e o filtro
// dele é exato: primeiro tenta como veio e em minúsculas (rápido); se não achar nada, percorre as sessões
// e compara em minúsculas (apanha quem comprou como "Joao@" e entra como "joao@", e o contrário).
export async function comprasDe(email: string): Promise<Compra[]> {
  if (email === ADMIN) {
    const t = process.env.CIA_ADMIN_TOKEN || "";
    return t.length >= 24 ? [{ produto: "construtora-ia", plano: "completo", sid: t, nome: "Flaviano" }] : [];
  }
  if (!SK() || !emailValido(email)) return [];
  const min = email.toLowerCase();
  const compras: Compra[] = [];
  const vistos = new Set<string>();
  for (const e of new Set([email, min])) {
    for (const c of await sessoesPagas(e, 3, () => true)) if (!vistos.has(c.sid)) { vistos.add(c.sid); compras.push(c); }
  }
  if (compras.length) return compras;
  return sessoesPagas("", 10, (s) => (s.customer_details?.email || "").toLowerCase() === min);
}

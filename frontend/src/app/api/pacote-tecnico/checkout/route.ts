import { NextRequest, NextResponse } from "next/server";
import { PRODUTO, PRECO, MODELOS, moedaDoPais } from "@/app/pacote-tecnico/modelos";

// Sessão de pagamento do Stripe para o pacote técnico de um modelo (100 € ou R$ 100). Sem SDK; a chave fica só no servidor.
export async function POST(req: NextRequest) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({ error: "Pagamento indisponível" }, { status: 503 });
  let body: { modelo?: string; origem?: string } = {};
  try { body = await req.json(); } catch {}
  const m = MODELOS[String(body.modelo || "")];
  if (!m) return NextResponse.json({ error: "Modelo desconhecido" }, { status: 400 });
  const pais = (req.headers.get("cf-ipcountry") || "").toUpperCase();
  const moeda = moedaDoPais(pais);
  const base = "https://casaslsf.com";
  const f = new URLSearchParams();
  f.set("mode", "payment");
  f.set("line_items[0][quantity]", "1");
  f.set("line_items[0][price_data][currency]", moeda);
  f.set("line_items[0][price_data][unit_amount]", String(PRECO[moeda]));
  f.set("line_items[0][price_data][product_data][name]", `Pacote técnico de arquitetura: ${m.nome} (DWG editável)`);
  f.set("line_items[0][price_data][product_data][description]", `${m.tipo}. Desenhos em DWG, DXF e PDF, mapa de quantidades em Excel, mapa de materiais, memória descritiva e caderno de encargos. Base para o teu arquiteto adaptar ao teu terreno; não inclui especialidades nem licenciamento.`);
  f.set("metadata[produto]", PRODUTO);
  f.set("metadata[modelo]", m.id);
  if (pais) f.set("metadata[pais]", pais.slice(0, 2));
  const origem = String(body.origem || "").slice(0, 60);
  if (origem) f.set("metadata[origem]", origem);
  f.set("payment_intent_data[metadata][produto]", PRODUTO);
  f.set("payment_intent_data[metadata][modelo]", m.id);
  f.set("customer_creation", "always");
  f.set("locale", moeda === "brl" ? "pt-BR" : "pt");
  f.set("expires_at", String(Math.floor(Date.now() / 1000) + 3 * 3600));
  f.set("after_expiration[recovery][enabled]", "true");
  f.set("consent_collection[promotions]", "auto");
  // Só meios com confirmação no momento: o ficheiro entrega-se na página de obrigado (Multibanco ficaria sem entrega).
  f.set("payment_method_types[0]", "card");
  f.set("payment_method_types[1]", moeda === "brl" ? "pix" : "mb_way");
  f.set("custom_text[submit][message]", "Ao pagar pedes o acesso imediato aos ficheiros digitais e aceitas que, por isso, deixa de haver direito de livre resolução de 14 dias. Uso do comprador para uma construção.");
  f.set("success_url", `${base}/pacote-tecnico/obrigado?s={CHECKOUT_SESSION_ID}`);
  f.set("cancel_url", `${base}${m.pagina}#pacote`);
  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: f.toString(),
  });
  const j = await r.json();
  if (!r.ok || !j.url) {
    console.error("pacote checkout", r.status, j?.error?.message);
    return NextResponse.json({ error: "Não foi possível abrir o pagamento" }, { status: 502 });
  }
  return NextResponse.json({ url: j.url, moeda, valor: PRECO[moeda] / 100 });
}

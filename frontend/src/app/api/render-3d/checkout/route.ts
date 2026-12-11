import { NextRequest, NextResponse } from "next/server";
import { PACOTES, MOEDA, PAISES_FX, type Moeda } from "@/app/render-3d/pacotes";
import { TEXTOS, lingua } from "@/app/render-3d/i18n";
import { enviarCapi, dadosDoPedido } from "@/lib/metaCapi";

// Cria a sessão de pagamento do Stripe para um pacote de 3D e devolve o link do checkout.
// Sem SDK: chamada direta à API do Stripe. A chave fica só no servidor (STRIPE_SECRET_KEY).
export async function POST(req: NextRequest) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({ error: "Pagamento indisponível" }, { status: 503 });
  let body: { pacote?: string; moeda?: string; lingua?: string; eventId?: string };
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Pedido inválido" }, { status: 400 }); }
  const p = PACOTES.find((x) => x.id === body.pacote);
  const l = lingua(body.lingua);
  const fx = (PAISES_FX as readonly string[]).includes(body.moeda || "");
  const m: Moeda = fx ? (body.moeda as Moeda) : l === "pt" && body.moeda === "br" ? "br" : "pt";
  if (!p) return NextResponse.json({ error: "Pacote desconhecido" }, { status: 400 });

  const base = "https://casaslsf.com";
  const f = new URLSearchParams();
  f.set("mode", "payment");
  f.set("line_items[0][quantity]", "1");
  f.set("line_items[0][price_data][currency]", MOEDA[m]);
  f.set("line_items[0][price_data][unit_amount]", String(p.valor[m]));
  f.set("line_items[0][price_data][product_data][name]", l === "pt" ? `Casa em 3D — pacote ${p.nome}` : `3D — ${TEXTOS[l].pacotes[p.id].nome}`);
  f.set("line_items[0][price_data][product_data][description]", l === "pt" ? `Entrega em ${p.prazo} depois de recebermos o projeto.` : `${TEXTOS[l].entrega} ${TEXTOS[l].pacotes[p.id].prazo}.`);
  f.set("metadata[servico]", "render-3d");
  f.set("metadata[pacote]", p.id);
  f.set("metadata[mercado]", m);
  f.set("metadata[lingua]", l);
  f.set("customer_creation", "always");
  f.set("billing_address_collection", "auto");
  const MSG: Record<string, string> = {"pt": "Depois de pagar, envias o PDF do projeto na página seguinte e recebes as prévias para aprovar antes da entrega final. Pagamento seguro pelo Stripe.", "en": "After paying, you upload your PDF plans on the next page and approve the previews before the final delivery. Secure payment by Stripe.", "es": "Después de pagar, subes el PDF del proyecto en la página siguiente y apruebas las vistas previas antes de la entrega final. Pago seguro con Stripe.", "fr": "Après le paiement, vous envoyez le PDF de vos plans sur la page suivante et validez les aperçus avant la livraison finale. Paiement sécurisé par Stripe.", "nl": "Na betaling upload je de pdf van je plannen op de volgende pagina en keur je de previews goed voor de definitieve levering. Veilig betalen via Stripe.", "de": "Nach der Zahlung laden Sie die PDF-Pläne auf der nächsten Seite hoch und geben die Vorschauen vor der finalen Lieferung frei. Sichere Zahlung über Stripe."};
  f.set("custom_text[submit][message]", MSG[l] || MSG.pt);
  f.set("locale", l !== "pt" ? l : m === "br" ? "pt-BR" : "pt");
  f.set("success_url", `${base}/render-3d/enviar?s={CHECKOUT_SESSION_ID}&p=${p.id}&m=${m}&l=${l}`);
  // Recuperação de pagamentos abandonados: se a pessoa não pagar, a sessão expira ao fim de 3 h
  // e o Stripe manda-lhe um email com um link novo (precisa da opção ligada no painel do Stripe).
  f.set("expires_at", String(Math.floor(Date.now() / 1000) + 3 * 3600));
  f.set("after_expiration[recovery][enabled]", "true");
  f.set("consent_collection[promotions]", "auto");
  f.set("cancel_url", `${base}${l === "pt" ? "/render-3d" : "/render-3d/" + l}${fx ? "?pais=" + m : ""}#pacotes`);

  const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: f.toString(),
  });
  const j = await r.json();
  if (!r.ok || !j.url) {
    console.error("render-3d checkout", r.status, j?.error?.message);
    return NextResponse.json({ error: "Não foi possível abrir o pagamento" }, { status: 502 });
  }
  const eventId = (body.eventId || "").slice(0, 64) || `ic_${j.id}`;
  await enviarCapi({
    nome: "InitiateCheckout", eventId, url: req.headers.get("referer") || `${base}/render-3d`,
    valor: p.valor[m] / 100, moeda: MOEDA[m], conteudo: `render-3d-${p.id}`, ...dadosDoPedido(req.headers),
  });
  return NextResponse.json({ url: j.url });
}

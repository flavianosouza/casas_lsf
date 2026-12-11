import type { Metadata } from "next";
import s from "../render.module.css";
import EnviarForm from "./EnviarForm";
import PixelCompra from "./PixelCompra";
import { TEXTOS, lingua } from "../i18n";
import { headers } from "next/headers";
import { enviarCapi, dadosDoPedido } from "@/lib/metaCapi";

/** Confirma no Stripe que a sessão está paga e envia a compra à API de Conversões da Meta (mesmo event_id do pixel). */
async function compraNoServidor(sid: string) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !/^cs_[A-Za-z0-9_]+$/.test(sid)) return;
  try {
    const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${sid}`, { headers: { Authorization: `Bearer ${key}` }, cache: "no-store" });
    const j = await r.json();
    if (!r.ok || j.payment_status !== "paid" || j.metadata?.servico !== "render-3d") return;
    const cd = j.customer_details || {};
    await enviarCapi({
      nome: "Purchase", eventId: sid, url: "https://casaslsf.com/render-3d/enviar",
      valor: (j.amount_total || 0) / 100, moeda: j.currency, conteudo: `render-3d-${j.metadata?.pacote || ""}`,
      email: cd.email, telefone: cd.phone, pais: cd.address?.country, ...dadosDoPedido(await headers()),
    });
  } catch {}
}

export const metadata: Metadata = { title: "Envia o teu projeto — casa em 3D", robots: { index: false, follow: false } };

export default async function Enviar({ searchParams }: { searchParams: Promise<{ s?: string; p?: string; m?: string; l?: string }> }) {
  const { s: sid = "", p: pacote = "", m: moeda = "pt", l: lg } = await searchParams;
  const l = lingua(lg);
  const t = TEXTOS[l].enviar;
  await compraNoServidor(sid);
  return (
    <main className={s.page} lang={l}>
      <section className={s.bloco} style={{ paddingTop: "6.5rem", maxWidth: 720 }}>
        <span className={s.kicker}>{t.kicker}</span>
        <h2>{t.h2}</h2>
        <p className={s.lead}>{t.lead}</p>
        <EnviarForm sid={sid} l={l} />
        <PixelCompra sid={sid} pacote={pacote} moeda={moeda} />
      </section>
    </main>
  );
}

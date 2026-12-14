import { NextRequest } from "next/server";
import { timingSafeEqual } from "crypto";
import { Resend } from "resend";
import { cancelarFunil, token, MARCA_ASSUNTO } from "@/lib/mapaFunil";
import { MARCA_PLANTA } from "@/lib/plantaFunil";

// Link "Não quero receber mais" dos emails da planta: cancela todos os emails agendados (planta e mapa) e marca o contacto como saído.
export async function GET(req: NextRequest) {
  const email = (req.nextUrl.searchParams.get("e") || "").trim().toLowerCase();
  const t = req.nextUrl.searchParams.get("t") || "";
  const certo = token(email);
  const ok = !!email && t.length === certo.length && timingSafeEqual(Buffer.from(t), Buffer.from(certo));
  if (ok) {
    await cancelarFunil(email, [MARCA_PLANTA, MARCA_ASSUNTO]).catch(() => 0);
    if (process.env.RESEND_API_KEY) {
      await new Resend(process.env.RESEND_API_KEY).contacts.update({ email, unsubscribed: true } as never).catch(() => {});
    }
  }
  const txt = ok ? "Pronto. Não vais receber mais emails desta série." : "Este link não é válido. Responde a qualquer email nosso com a palavra SAIR e tratamos disso.";
  return new Response(
    `<!doctype html><html lang="pt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>OBRASNET</title></head><body style="font-family:Arial,sans-serif;background:#07090c;color:#e9edf2;display:grid;place-items:center;min-height:100vh;margin:0;padding:20px;text-align:center"><div><p style="font-size:18px">${txt}</p><p><a href="https://casaslsf.com" style="color:#f5a623">casaslsf.com</a></p></div></body></html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}

import { NextRequest, NextResponse } from "next/server";
import { ADMIN, COOKIE, criarToken, emailDaSessao, lerToken } from "../sessao";

// Abre a área de membros: valida o link do email (?t=) ou o link de uma compra (?s=cs_...),
// guarda um cookie assinado durante 30 dias e segue para /membros. ?sair=1 termina a sessão.
export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  if (p.get("sair")) {
    const fora = NextResponse.redirect("https://casaslsf.com/membros", 303);
    fora.cookies.set(COOKIE, "", { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 0 });
    return fora;
  }
  let email = lerToken(p.get("t"));
  const s = p.get("s") || "";
  if (!email && s) {
    const adm = process.env.CIA_ADMIN_TOKEN || "";
    email = adm.length >= 24 && s === adm ? ADMIN : await emailDaSessao(s);
  }
  const res = NextResponse.redirect(`https://casaslsf.com/membros${email ? "" : "?e=1"}`, 303);
  if (email) {
    res.cookies.set(COOKIE, criarToken(email, 60 * 24 * 30), { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30 });
  }
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("Referrer-Policy", "no-referrer");
  return res;
}

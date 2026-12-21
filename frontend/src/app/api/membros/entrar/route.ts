import { NextRequest, NextResponse, after } from "next/server";
import { Resend } from "resend";
import { comprasDe, criarToken, emailValido } from "../sessao";

// Pedido de entrada na área de membros: envia por email um link que vale 60 minutos.
// A resposta é sempre igual, haja ou não compras com esse email (não revela quem é cliente).
const ultimo = new Map<string, number>();

export async function POST(req: NextRequest) {
  let email = "";
  try {
    email = String((await req.json())?.email || "").trim();
  } catch {}
  if (!emailValido(email)) return NextResponse.json({ error: "Escreve um email válido" }, { status: 400 });
  const k = email.toLowerCase();
  const agora = Date.now();
  if ((ultimo.get(k) || 0) > agora - 120_000) return NextResponse.json({ ok: true });
  if (ultimo.size > 5000) ultimo.clear();
  ultimo.set(k, agora);
  after(async () => {
    try {
      // O Stripe guarda o email como a pessoa o escreveu: tenta assim e em minúsculas.
      for (const e of new Set([email, k])) {
        if (!(await comprasDe(e)).length) continue;
        const link = `https://casaslsf.com/api/membros/abrir?t=${encodeURIComponent(criarToken(e, 60))}`;
        await new Resend(process.env.RESEND_API_KEY).emails.send({
          from: "OBRASNET · Casas LSF <leads@casaslsf.com>",
          to: [email],
          replyTo: "orcamento@casaslsf.com",
          subject: "O teu link para a área de membros",
          html: `<p>Olá!</p>
<p>Carrega no botão para entrares na tua área de membros da OBRASNET. O link vale durante 60 minutos.</p>
<p><a href="${link}" style="display:inline-block;padding:12px 20px;background:#f07d17;color:#111;border-radius:10px;font-weight:700;text-decoration:none">Entrar na área de membros</a></p>
<p>Se não foste tu a pedir, ignora este email.</p>
<p>OBRASNET · casaslsf.com</p>`,
        });
        break;
      }
    } catch (e) {
      console.error("membros entrar", (e as Error).name);
    }
  });
  return NextResponse.json({ ok: true });
}

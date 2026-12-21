import { NextRequest, NextResponse } from "next/server";
import { alunoPago } from "../sessao";
import { MODULOS } from "@/app/construtora-com-ia/_conteudo/aulas";

// Áudio de uma aula (voz do professor) em pt, br ou en, só para alunos com pagamento confirmado.
// Passa o pedido Range ao servidor de ficheiros privado, como o vídeo.
const LINGUAS = ["pt", "br", "en"];

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const s = await alunoPago(q.get("s") || "");
  if (!s) return NextResponse.json({ error: "Pagamento não encontrado" }, { status: 402 });
  const id = q.get("a") || "";
  const l = q.get("l") || "pt";
  const mod = MODULOS.find((m) => m.aulas.some((a) => a.id === id));
  if (!mod || !LINGUAS.includes(l)) return NextResponse.json({ error: "Sem áudio" }, { status: 404 });
  if (mod.completo && s.metadata?.plano !== "completo") return NextResponse.json({ error: "Disponível na versão Completo" }, { status: 403 });
  const base = (process.env.CIA_KIT_URL || "").replace(/[^/]+$/, "");
  if (!base) return NextResponse.json({ error: "Indisponível" }, { status: 503 });
  const h: Record<string, string> = {};
  const r = req.headers.get("range"); if (r) h.range = r;
  const up = await fetch(`${base}audio/${l}/${id}.mp3`, { headers: h, cache: "no-store" });
  if (!up.ok && up.status !== 206) return NextResponse.json({ error: "Sem áudio" }, { status: 404 });
  const out = new Headers({ "Content-Type": "audio/mpeg", "Accept-Ranges": "bytes", "Cache-Control": "private, max-age=3600" });
  for (const k of ["content-length", "content-range"]) { const v = up.headers.get(k); if (v) out.set(k, v); }
  return new NextResponse(up.body, { status: up.status, headers: out });
}

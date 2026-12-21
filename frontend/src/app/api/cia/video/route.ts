import { NextRequest, NextResponse } from "next/server";
import { alunoPago } from "../sessao";
import { MODULOS } from "@/app/construtora-com-ia/_conteudo/aulas";

// Vídeo de uma aula, só para alunos com pagamento confirmado. Passa o pedido Range ao servidor de ficheiros privado.
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const s = await alunoPago(q.get("s") || "");
  if (!s) return NextResponse.json({ error: "Pagamento não encontrado" }, { status: 402 });
  const id = q.get("a") || "";
  const mod = MODULOS.find((m) => m.aulas.some((a) => a.id === id));
  const aula = mod?.aulas.find((a) => a.id === id);
  if (!aula?.video) return NextResponse.json({ error: "Sem vídeo" }, { status: 404 });
  if (mod?.completo && s.metadata?.plano !== "completo") return NextResponse.json({ error: "Disponível na versão Completo" }, { status: 403 });
  const base = (process.env.CIA_KIT_URL || "").replace(/[^/]+$/, "");
  if (!base) return NextResponse.json({ error: "Indisponível" }, { status: 503 });
  const h: Record<string, string> = {};
  const r = req.headers.get("range"); if (r) h.range = r;
  // Vídeo com a voz da língua pedida (aulas/<pt|br|en>/); se não existir, serve o vídeo original.
  const l = q.get("l") || "";
  const lin = l === "pt" || l === "br" || l === "en" ? l : "";
  let up = lin ? await fetch(base + "aulas/" + lin + "/" + aula.video, { headers: h, cache: "no-store" }) : null;
  if (!up || up.status === 404) up = await fetch(base + "aulas/" + aula.video, { headers: h, cache: "no-store" });
  const out = new Headers({ "Content-Type": "video/mp4", "Accept-Ranges": "bytes", "Cache-Control": "private, max-age=3600" });
  for (const k of ["content-length", "content-range"]) { const v = up.headers.get(k); if (v) out.set(k, v); }
  return new NextResponse(up.body, { status: up.status, headers: out });
}

import { NextRequest, NextResponse } from "next/server";
import { sessaoPaga, urlZip } from "../sessao";

// Descarrega o ZIP do pacote técnico, só para quem pagou.
export async function GET(req: NextRequest) {
  const p = await sessaoPaga(req.nextUrl.searchParams.get("s") || "");
  if (!p) return NextResponse.json({ error: "Pagamento não encontrado" }, { status: 402 });
  const u = urlZip(p.modelo);
  const erro = () => NextResponse.json({ error: "Ficheiro indisponível; escreve-nos para orcamento@casaslsf.com" }, { status: 503 });
  if (!u) return erro();
  const r = await fetch(u, { cache: "no-store" });
  if (!r.ok || !r.body) return erro();
  const h: Record<string, string> = {
    "Content-Type": "application/zip",
    "Content-Disposition": `attachment; filename="${p.modelo.ficheiro}"`,
    "Cache-Control": "private, no-store",
  };
  const len = r.headers.get("content-length");
  if (len) h["Content-Length"] = len;
  return new NextResponse(r.body, { headers: h });
}

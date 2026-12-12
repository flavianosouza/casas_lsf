import { NextRequest, NextResponse } from "next/server";
import { sessaoPaga, urlFicheiro } from "../sessao";

// Descarrega o guia (PDF) ou o pacote com mapas, tabelas e ficheiros (ZIP), só para quem pagou.
export async function GET(req: NextRequest) {
  const s = await sessaoPaga(req.nextUrl.searchParams.get("s") || "");
  if (!s) return NextResponse.json({ error: "Pagamento não encontrado" }, { status: 402 });
  const f = req.nextUrl.searchParams.get("f") === "zip" ? "zip" : "pdf";
  const u = urlFicheiro(f);
  if (!u) return NextResponse.json({ error: "Ficheiro indisponível; escreve-nos para orcamento@casaslsf.com" }, { status: 503 });
  const r = await fetch(u, { cache: "no-store" });
  if (!r.ok || !r.body) return NextResponse.json({ error: "Ficheiro indisponível; escreve-nos para orcamento@casaslsf.com" }, { status: 503 });
  const nome = f === "zip" ? "Terrenos_AUGI_Sintra_OBRASNET.zip" : "Guia_Terrenos_AUGI_Sintra_OBRASNET.pdf";
  const h: Record<string, string> = {
    "Content-Type": f === "zip" ? "application/zip" : "application/pdf",
    "Content-Disposition": `attachment; filename="${nome}"`,
    "Cache-Control": "private, no-store",
  };
  const len = r.headers.get("content-length");
  if (len) h["Content-Length"] = len;
  return new NextResponse(r.body, { headers: h });
}

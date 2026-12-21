import { NextRequest, NextResponse } from "next/server";
import { alunoPago, kitZip, kitZipLingua } from "../sessao";

// Descarrega o kit de prompts (ZIP), só para alunos com pagamento confirmado.
export async function GET(req: NextRequest) {
  const s = await alunoPago(req.nextUrl.searchParams.get("s") || "");
  if (!s) return NextResponse.json({ error: "Pagamento não encontrado" }, { status: 402 });
  const completo = req.nextUrl.searchParams.get("tipo") === "completo";
  if (completo && s.metadata?.plano !== "completo") return NextResponse.json({ error: "Disponível na versão Completo" }, { status: 403 });
  // O kit de prompts existe em pt, br e en; o do módulo 6 só em pt. Se o traduzido falhar, segue o original.
  const l = req.nextUrl.searchParams.get("l");
  const z = (!completo && (l === "br" || l === "en") ? await kitZipLingua(l) : null) || (await kitZip(completo));
  if (!z) return NextResponse.json({ error: "Kit indisponível; escreve-nos para orcamento@casaslsf.com" }, { status: 503 });
  return new NextResponse(new Uint8Array(z), {
    headers: { "Content-Type": "application/zip", "Content-Disposition": `attachment; filename="${completo ? "Kit_Completo_Construtora_com_IA.zip" : "Kit_Construtora_com_IA.zip"}"`, "Cache-Control": "private, no-store" },
  });
}

import { NextRequest, NextResponse } from "next/server";
import { alunoPago, kitZip } from "../sessao";

// Descarrega o kit de prompts (ZIP), só para alunos com pagamento confirmado.
export async function GET(req: NextRequest) {
  const s = await alunoPago(req.nextUrl.searchParams.get("s") || "");
  if (!s) return NextResponse.json({ error: "Pagamento não encontrado" }, { status: 402 });
  const z = await kitZip();
  if (!z) return NextResponse.json({ error: "Kit indisponível; escreve-nos para orcamento@casaslsf.com" }, { status: 503 });
  return new NextResponse(new Uint8Array(z), {
    headers: { "Content-Type": "application/zip", "Content-Disposition": 'attachment; filename="Kit_Construtora_com_IA.zip"', "Cache-Control": "private, no-store" },
  });
}

import { NextRequest, NextResponse } from "next/server";
import { sessaoPaga, pdfDoGuia } from "../sessao";

// Descarrega o PDF do guia, só para quem pagou (o link leva o código da sessão do Stripe).
export async function GET(req: NextRequest) {
  const s = await sessaoPaga(req.nextUrl.searchParams.get("s") || "");
  if (!s) return NextResponse.json({ error: "Pagamento não encontrado" }, { status: 402 });
  const pdf = await pdfDoGuia();
  if (!pdf) return NextResponse.json({ error: "Guia indisponível; escreve-nos para orcamento@casaslsf.com" }, { status: 503 });
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Guia_Casa_LSF_OBRASNET.pdf"',
      "Cache-Control": "private, no-store",
    },
  });
}

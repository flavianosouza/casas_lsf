import { NextRequest, NextResponse } from "next/server";
import { moedaDoPais } from "@/app/pacote-tecnico/modelos";

export const dynamic = "force-dynamic";

// Moeda a mostrar na página (o checkout volta a decidir no servidor, pelo mesmo cabeçalho).
export async function GET(req: NextRequest) {
  return NextResponse.json({ moeda: moedaDoPais(req.headers.get("cf-ipcountry")) }, { headers: { "Cache-Control": "private, no-store" } });
}

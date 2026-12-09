import type { Metadata } from "next";
import s from "../render.module.css";
import EnviarForm from "./EnviarForm";
import PixelCompra from "./PixelCompra";
import { TEXTOS, lingua } from "../i18n";

export const metadata: Metadata = { title: "Envia o teu projeto — casa em 3D", robots: { index: false, follow: false } };

export default async function Enviar({ searchParams }: { searchParams: Promise<{ s?: string; p?: string; m?: string; l?: string }> }) {
  const { s: sid = "", p: pacote = "", m: moeda = "pt", l: lg } = await searchParams;
  const l = lingua(lg);
  const t = TEXTOS[l].enviar;
  return (
    <main className={s.page} lang={l}>
      <section className={s.bloco} style={{ paddingTop: "6.5rem", maxWidth: 720 }}>
        <span className={s.kicker}>{t.kicker}</span>
        <h2>{t.h2}</h2>
        <p className={s.lead}>{t.lead}</p>
        <EnviarForm sid={sid} l={l} />
        <PixelCompra sid={sid} pacote={pacote} moeda={moeda} />
      </section>
    </main>
  );
}

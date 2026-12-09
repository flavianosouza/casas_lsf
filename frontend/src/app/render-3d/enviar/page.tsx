import type { Metadata } from "next";
import s from "../render.module.css";
import EnviarForm from "./EnviarForm";
import PixelCompra from "./PixelCompra";

export const metadata: Metadata = { title: "Envia o teu projeto — casa em 3D", robots: { index: false, follow: false } };

export default async function Enviar({ searchParams }: { searchParams: Promise<{ s?: string; p?: string; m?: string }> }) {
  const { s: sid = "", p: pacote = "", m: moeda = "pt" } = await searchParams;
  return (
    <main className={s.page}>
      <section className={s.bloco} style={{ paddingTop: "6.5rem", maxWidth: 720 }}>
        <span className={s.kicker}>Pagamento recebido</span>
        <h2>Agora envia-nos o teu projeto</h2>
        <p className={s.lead}>Junta o PDF do projeto aprovado: plantas com medidas, alçados e cortes. Se forem vários ficheiros, podes juntá-los todos.</p>
        <EnviarForm sid={sid} />
        <PixelCompra sid={sid} pacote={pacote} moeda={moeda} />
      </section>
    </main>
  );
}

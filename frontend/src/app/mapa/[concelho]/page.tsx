import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ehConcelho, CONCELHOS } from "@/lib/mapaFunil";
import { PAGINA } from "../dados";
import Captura from "./Captura";
import m from "../mapa.module.css";

export function generateStaticParams() {
  return Object.keys(PAGINA).map((concelho) => ({ concelho }));
}

export async function generateMetadata({ params }: { params: Promise<{ concelho: string }> }): Promise<Metadata> {
  const { concelho } = await params;
  if (!ehConcelho(concelho)) return {};
  const p = PAGINA[concelho];
  return {
    title: `Mapa grátis dos lotes de ${p.nome} · OBRASNET`,
    description: p.texto,
    robots: { index: false, follow: true },
    openGraph: { title: p.titulo, description: p.texto, images: [`/lotes-${concelho}/og.jpg`] },
  };
}

export default async function MapaGratis({ params }: { params: Promise<{ concelho: string }> }) {
  const { concelho } = await params;
  if (!ehConcelho(concelho)) notFound();
  const p = PAGINA[concelho];
  const d = CONCELHOS[concelho];
  return (
    <main className={m.page}>
      <section className={m.hero}>
        <div className={m.txt}>
          <span className={m.kicker}>Grátis · {p.nome}</span>
          <h1>{p.titulo}</h1>
          <p className={m.lead}>{p.texto}</p>
          <Captura concelho={concelho} nome={p.nome} capa={p.capa} perguntas={d.perguntas} />
        </div>
        <figure className={m.img}>
          <Image src={p.img} alt={p.alt} width={p.w} height={p.h} priority sizes="(max-width: 900px) 100vw, 46vw" />
          <figcaption>Pré-visualização. A versão completa, em alta resolução, vai para o teu email.</figcaption>
        </figure>
      </section>
      <section className={m.quem}>
        <p><strong>Quem faz este mapa:</strong> a OBRASNET, que constrói casas em LSF na Grande Lisboa desde 2016. Juntámos os documentos oficiais da câmara num só mapa, fácil de ler no telemóvel.</p>
      </section>
    </main>
  );
}

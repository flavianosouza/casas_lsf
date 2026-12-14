import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ehModeloPlanta, PLANTAS } from "@/lib/plantaFunil";
import Captura from "./Captura";
import m from "../planta.module.css";

export function generateStaticParams() {
  return Object.keys(PLANTAS).map((modelo) => ({ modelo }));
}

export async function generateMetadata({ params }: { params: Promise<{ modelo: string }> }): Promise<Metadata> {
  const { modelo } = await params;
  if (!ehModeloPlanta(modelo)) return {};
  const p = PLANTAS[modelo];
  return {
    title: `${p.titulo} · OBRASNET`,
    description: p.texto,
    robots: { index: false, follow: true },
    openGraph: { title: p.titulo, description: p.texto, images: [p.img] },
  };
}

// Página de captura da planta grátis de um modelo: email → planta na hora → oferta do pacote técnico em DWG.
export default async function PlantaGratis({ params }: { params: Promise<{ modelo: string }> }) {
  const { modelo } = await params;
  if (!ehModeloPlanta(modelo)) notFound();
  const p = PLANTAS[modelo];
  return (
    <main className={m.page}>
      <Captura modelo={modelo} nome={p.nome} titulo={p.titulo} texto={p.texto} img={p.img} w={p.w} h={p.h} alt={p.alt} pacote={p.pacote} amostras={p.amostras} />
      <section className={m.quem}>
        <p><strong>Quem desenhou esta planta:</strong> a OBRASNET, que constrói casas em LSF na Grande Lisboa desde 2016. É uma planta de estudo, sem revisão de arquiteto: os afastamentos e a área que se pode ocupar mudam de câmara para câmara.</p>
      </section>
    </main>
  );
}

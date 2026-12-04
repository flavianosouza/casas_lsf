import type { Metadata } from "next";
import Andar3D from "./Andar3D";

export const metadata: Metadata = {
  title: "Anda dentro da moradia T4 em U — visita 3D",
  description: "Entra na moradia T4 em U da OBRASNET e anda por todas as divisões em 3D. Toca nos móveis para ver o preço.",
  alternates: { canonical: "https://casaslsf.com/moradia-t4-em-u/andar" },
};

export default function Page() {
  return <Andar3D />;
}

import type { Metadata } from "next";
import Visita from "./Visita";

const URL = "https://casaslsf.com/visita-3d/cabana-em-a";

export const metadata: Metadata = {
  title: "Visita 3D: cabana em A em LSF (T2)",
  description:
    "Entra na cabana em A da OBRASNET: vê a casa de dia e de noite, abre o telhado, escolhe a divisão e vê a estrutura em aço leve e o percurso do sol no verão e no inverno.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Visita 3D: cabana em A em LSF",
    description: "Escolhe a divisão e entra: sala com 6,93 m de pé-direito, mezanino, escada em espinha e varanda virada a sul.",
    url: URL,
    images: ["/visita-3d/cabana-em-a/og.jpg"],
    type: "website",
  },
};

export default function Page() {
  return <Visita />;
}

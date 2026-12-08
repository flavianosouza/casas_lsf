import type { Metadata } from "next";
import Image from "next/image";
import s from "./render.module.css";
import Pacotes from "./Pacotes";

const URL = "https://casaslsf.com/render-3d";
const WA = (msg: string) => `https://wa.me/351930423456?text=${encodeURIComponent(msg)}`;

export const metadata: Metadata = {
  title: "A tua casa em 3D antes de construir: imagens e visita 360° a partir do teu projeto",
  description:
    "Envias o projeto aprovado em PDF e recebes a casa em 3D: fachadas, interiores mobilados e uma visita 360° para andares lá dentro no telemóvel.",
  alternates: { canonical: URL },
  robots: { index: false, follow: false }, // escondida do Google até o Flaviano aprovar
  openGraph: {
    title: "A tua casa em 3D antes de construir",
    description: "Fachadas, interiores mobilados e visita 360° a partir do teu projeto.",
    url: URL,
    images: ["/render-3d/frente-noite.webp"],
    type: "website",
  },
};

const EXEMPLOS = [
  { src: "/render-3d/frente-dia.webp", alt: "Fachada de moradia em 3D, de dia" },
  { src: "/render-3d/sala.webp", alt: "Sala mobilada em 3D com vidro para o pátio" },
  { src: "/render-3d/patio-tarde.webp", alt: "Pátio com piscina ao fim da tarde, em 3D" },
  { src: "/render-3d/suite.webp", alt: "Suíte mobilada em 3D" },
  { src: "/render-3d/cozinha.webp", alt: "Cozinha com ilha em 3D" },
  { src: "/render-3d/frente-noite.webp", alt: "Fachada de moradia em 3D, à noite" },
];

const PASSOS = [
  ["Escolhes o pacote", "Três pacotes, com preço fechado e prazo de entrega."],
  ["Envias o projeto", "O PDF do projeto: plantas com medidas, alçados e cortes."],
  ["Aprovas as prévias", "Antes do trabalho final, recebes umas imagens rápidas para confirmar que a casa está certa."],
  ["Recebes a tua casa", "Imagens em alta resolução e, no pacote Imersivo, a visita 360° com link para partilhar."],
];

const PERGUNTAS = [
  ["Serve um esboço feito à mão?", "Só se tiver as medidas. Sem medidas, a casa sairia inventada. Nesse caso fala connosco antes de comprar."],
  ["Posso escolher o estilo e os móveis?", "Sim. Diz-nos o estilo que preferes. Os móveis são produtos reais da Amazon, com link para comprares cada peça, se quiseres."],
  ["E se a casa não ficar como no projeto?", "Cada pacote inclui uma revisão. Se precisares de mais, dizemos-te o custo antes de começar."],
  ["Publicam a minha casa?", "Não, sem a tua autorização por escrito."],
  ["Porque é mais barato do que um estúdio?", "Usamos programas próprios e inteligência artificial para montar e mobilar a casa. O tempo que poupamos vai para o preço."],
];

export default function Render3D() {
  return (
    <main className={s.page}>
      <section className={s.hero}>
        <div className={s.heroTxt}>
          <span className={s.pill}>Imagens 3D e visita 360° · a partir do teu projeto</span>
          <h1>Vê a tua casa pronta <em>antes de a construir.</em></h1>
          <p className={s.lead}>Envias o projeto aprovado em PDF. Entregamos a casa em 3D: fachadas, interiores mobilados e uma visita para andares lá dentro, no telemóvel.</p>
          <div className={s.ctas}>
            <a href="#pacotes" className={s.btn}>Ver os pacotes</a>
            <a href="/visita-serra/" className={s.btnGhost} target="_blank" rel="noopener">Experimentar uma visita 360°</a>
          </div>
        </div>
        <div className={s.heroImg}>
          <Image src="/render-3d/frente-noite.webp" alt="Moradia em 3D à noite, com as luzes acesas" fill priority sizes="(max-width: 900px) 100vw, 45vw" />
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Feito por nós</span>
        <h2>Exemplos de casas em 3D</h2>
        <div className={s.galeria}>
          {EXEMPLOS.map((e) => (
            <figure key={e.src}><Image src={e.src} alt={e.alt} width={1072} height={1920} sizes="(max-width: 700px) 50vw, 33vw" /></figure>
          ))}
        </div>
      </section>

      <section id="pacotes" className={s.bloco}>
        <span className={s.kicker}>Pacotes</span>
        <h2>Escolhe o que precisas</h2>
        <Pacotes />
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Como funciona</span>
        <h2>Do PDF à casa pronta</h2>
        <ol className={s.passos}>
          {PASSOS.map(([t, d], i) => (
            <li key={t}><b>{i + 1}</b><div><h3>{t}</h3><p>{d}</p></div></li>
          ))}
        </ol>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Perguntas</span>
        <h2>Antes de comprares</h2>
        <div className={s.faq}>
          {PERGUNTAS.map(([q, r]) => (
            <details key={q}><summary>{q}</summary><p>{r}</p></details>
          ))}
        </div>
      </section>

      <footer className={s.rodape}>OBRASNET · construção em aço leve desde 2016 · <a href={WA("Olá! Tenho uma dúvida sobre o 3D da minha casa.")}>Falar no WhatsApp</a></footer>
    </main>
  );
}

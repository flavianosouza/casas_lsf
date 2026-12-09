import Image from "next/image";
import Link from "next/link";
import s from "./render.module.css";
import Pacotes from "./Pacotes";
import { TEXTOS, LINGUAS, NOME_LINGUA, caminho, type Lingua } from "./i18n";

const WA = (msg: string) => `https://wa.me/351930423456?text=${encodeURIComponent(msg)}`;
const FOTOS = ["/render-3d/frente-dia.webp", "/render-3d/sala.webp", "/render-3d/patio-tarde.webp", "/render-3d/suite.webp", "/render-3d/cozinha.webp", "/render-3d/frente-noite.webp"];

/** Página de venda do serviço de 3D, igual em todas as línguas (os textos vêm de i18n.ts). */
export default function Pagina({ l }: { l: Lingua }) {
  const t = TEXTOS[l];
  return (
    <main className={s.page} lang={l}>
      <nav className={s.linguas} aria-label="Language">
        {LINGUAS.map((x) => (
          <Link key={x} href={caminho(x)} hrefLang={x} aria-current={x === l ? "page" : undefined}>{NOME_LINGUA[x]}</Link>
        ))}
      </nav>
      <section className={s.hero}>
        <div className={s.heroTxt}>
          <span className={s.pill}>{t.pill}</span>
          <h1>{t.h1a} <em>{t.h1b}</em></h1>
          <p className={s.lead}>{t.lead}</p>
          <div className={s.ctas}>
            <a href="#pacotes" className={s.btn}>{t.verPacotes}</a>
            <a href="/visita-serra/" className={s.btnGhost} target="_blank" rel="noopener">{t.experimentar}</a>
          </div>
        </div>
        <div className={s.heroImg}>
          <Image src="/render-3d/frente-noite.webp" alt={t.heroAlt} fill priority sizes="(max-width: 900px) 100vw, 45vw" />
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>{t.exKicker}</span>
        <h2>{t.exTitulo}</h2>
        <div className={s.galeria}>
          {FOTOS.map((src, i) => (
            <figure key={src}><Image src={src} alt={t.exAlts[i]} width={1072} height={1920} sizes="(max-width: 700px) 50vw, 33vw" /></figure>
          ))}
        </div>
      </section>

      <section id="pacotes" className={s.bloco}>
        <span className={s.kicker}>{t.pacKicker}</span>
        <h2>{t.pacTitulo}</h2>
        <Pacotes l={l} />
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>{t.passosKicker}</span>
        <h2>{t.passosTitulo}</h2>
        <ol className={s.passos}>
          {t.passos.map(([a, d], i) => (
            <li key={a}><b>{i + 1}</b><div><h3>{a}</h3><p>{d}</p></div></li>
          ))}
        </ol>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>{t.faqKicker}</span>
        <h2>{t.faqTitulo}</h2>
        <div className={s.faq}>
          {t.faq.map(([q, r]) => (
            <details key={q}><summary>{q}</summary><p>{r}</p></details>
          ))}
        </div>
      </section>

      <footer className={s.rodape}>{t.rodape} · <a href={WA(t.whatsMsg)}>{t.whats}</a></footer>
    </main>
  );
}

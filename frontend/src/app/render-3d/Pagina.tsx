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
        <p className={s.duvida}><a className={s.btnWa} href={WA(t.whatsMsg)}>{t.duvida}</a></p>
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

      <a className={s.waFlutuante} href={WA(t.whatsMsg)} aria-label={t.whats}>
        <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true"><path fill="#fff" d="M16 3C9 3 3.3 8.6 3.3 15.5c0 2.4.7 4.7 2 6.7L3 29l7-2.2c1.9 1 4 1.6 6 1.6 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.3 1.3-4-.3-.4a10.3 10.3 0 0 1-1.6-5.6C5.5 9.8 10.2 5.2 16 5.2s10.5 4.6 10.5 10.3S21.8 26 16 26zm5.8-7.7c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.6 8.6 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3c.2.2 2.2 3.4 5.4 4.7 2 .8 2.8.9 3.8.8.6-.1 1.9-.8 2.2-1.5s.3-1.3.2-1.5-.3-.2-.6-.4z"/></svg>
      </a>

      <footer className={s.rodape}>{t.rodape} · <a href={WA(t.whatsMsg)}>{t.whats}</a></footer>
    </main>
  );
}

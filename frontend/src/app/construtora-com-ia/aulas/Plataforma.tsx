"use client";
import { useEffect, useMemo, useState } from "react";
import s from "./plataforma.module.css";

type Aula = { id: string; titulo: string; min: number; corpo: string; video?: string };
type Modulo = { id: string; titulo: string; resumo: string; aulas: Aula[]; bloqueado?: boolean };
type Lingua = "pt" | "br" | "en";
const LINGUAS: { id: Lingua; nome: string }[] = [{ id: "pt", nome: "Português (PT)" }, { id: "br", nome: "Português (BR)" }, { id: "en", nome: "English" }];

// Textos da própria plataforma em cada língua (os das aulas vêm do servidor).
const UI = {
  pt: {
    todas: "← Todas as aulas", modulo: "Módulo", aula: "Aula", audio: "Aula em áudio · voz do professor", lingua: "Língua", videoNota: "",
    vista: "✓ Vista", marcar: "Marcar como vista", proxima: "Próxima", kit: "Descarregar o kit", ola: "Olá", modulos: "módulos", aulas: "aulas",
    resumo: "kit com 12 prompts mestre. O sistema de uma construtora real, passo a passo.", de: "de", vistas: "aulas vistas",
    continuar: "Continuar", comecar: "Começar", kitBtn: "⬇ Kit de prompts", kit6: "⬇ Kit do módulo 6", aSeguir: "A seguir", completo: "🔒 Versão Completo", jaVista: "vista", duvidas: "Dúvidas?", membros: "Área de membros",
  },
  br: {
    todas: "← Todas as aulas", modulo: "Módulo", aula: "Aula", audio: "Aula em áudio · voz do professor", lingua: "Idioma", videoNota: "A voz está em português do Brasil. As legendas e as telas do vídeo estão em português de Portugal.",
    vista: "✓ Vista", marcar: "Marcar como vista", proxima: "Próxima", kit: "Baixar o kit", ola: "Olá", modulos: "módulos", aulas: "aulas",
    resumo: "kit com 12 prompts mestre. O sistema de uma construtora real, passo a passo.", de: "de", vistas: "aulas vistas",
    continuar: "Continuar", comecar: "Começar", kitBtn: "⬇ Kit de prompts", kit6: "⬇ Kit do módulo 6", aSeguir: "A seguir", completo: "🔒 Versão Completo", jaVista: "vista", duvidas: "Dúvidas?", membros: "Área de membros",
  },
  en: {
    todas: "← All lessons", modulo: "Module", aula: "Lesson", audio: "Audio lesson · the teacher's voice", lingua: "Language", videoNota: "The voice is in English. The captions and screens in the video are in Portuguese.",
    vista: "✓ Watched", marcar: "Mark as watched", proxima: "Next", kit: "Download the kit", ola: "Hi", modulos: "modules", aulas: "lessons",
    resumo: "kit with 12 master prompts. The system of a real construction company, step by step.", de: "of", vistas: "lessons watched",
    continuar: "Continue", comecar: "Start", kitBtn: "⬇ Prompt kit", kit6: "⬇ Module 6 kit", membros: "Members area", aSeguir: "Up next", completo: "🔒 Complete version", jaVista: "watched", duvidas: "Questions?",
  },
};

// O professor: um boneco desenhado que pisca os olhos e mexe a boca enquanto o áudio toca.
function Professor({ aFalar }: { aFalar: boolean }) {
  return (
    <svg className={`${s.prof} ${aFalar ? s.aFalar : ""}`} viewBox="0 0 120 120" role="img" aria-label="Professor">
      <circle cx="60" cy="60" r="58" fill="#1b1e25" />
      <path d="M18 120c2-24 20-34 42-34s40 10 42 34z" fill="#f07d17" />
      <path d="M48 88l12 12 12-12-4-8H52z" fill="#f4f5f7" />
      <rect x="52" y="70" width="16" height="16" rx="6" fill="#e2a678" />
      <ellipse cx="60" cy="50" rx="24" ry="27" fill="#f0b98a" />
      <path d="M36 46c-2-20 10-30 24-30s27 9 24 30c-4-9-9-13-24-13s-20 4-24 13z" fill="#2b2118" />
      <g className={s.olhos}><ellipse cx="50" cy="51" rx="2.6" ry="3.2" fill="#1b1e25" /><ellipse cx="70" cy="51" rx="2.6" ry="3.2" fill="#1b1e25" /></g>
      <g fill="none" stroke="#1b1e25" strokeWidth="2"><rect x="42" y="44" width="15" height="13" rx="5" /><rect x="63" y="44" width="15" height="13" rx="5" /><path d="M57 50h6" /></g>
      <ellipse className={s.boca} cx="60" cy="66" rx="6" ry="2.4" fill="#7a3b2e" />
    </svg>
  );
}

// Área de alunos com aspeto de plataforma de streaming: capa grande, filas de aulas por módulo,
// "continuar a ver" e aulas vistas guardadas neste navegador. Cada aula é áudio (PT, BR ou EN) + texto na mesma língua.
export default function Plataforma({ textos, kit, kitCompleto, nome, sid, linguaInicial }: { textos: Record<Lingua, Modulo[]>; kit: string; kitCompleto: string; nome: string; sid: string; linguaInicial: Lingua }) {
  const [vistas, setVistas] = useState<string[]>([]);
  const [aberta, setAberta] = useState<string | null>(null);
  const [ultima, setUltima] = useState<string | null>(null);
  const [lingua, setLingua] = useState<Lingua>(linguaInicial);
  const [aFalar, setAFalar] = useState(false);
  const modulos = textos[lingua];
  const t = UI[lingua];
  const lista = useMemo(() => modulos.filter((m) => !m.bloqueado).flatMap((m, mi) => m.aulas.map((a, ai) => ({ ...a, mi, ai, mod: m }))), [modulos]);
  const mudarLingua = (l: Lingua) => { setLingua(l); setAFalar(false); try { localStorage.setItem("cia_lingua", l); } catch {} };
  useEffect(() => {
    try {
      setVistas(JSON.parse(localStorage.getItem("cia_vistas") || "[]"));
      setUltima(localStorage.getItem("cia_ultima"));
      const l = localStorage.getItem("cia_lingua");
      if (l === "pt" || l === "br" || l === "en") setLingua(l);
      // A área de membros liga a uma aula concreta com #a=<id>.
      const h = window.location.hash.match(/^#a=([a-z0-9]+)$/);
      if (h) { setAberta(h[1]); window.history.replaceState(null, "", window.location.pathname + window.location.search); }
    } catch {}
  }, []);
  const guarda = (v: string[]) => { setVistas(v); try { localStorage.setItem("cia_vistas", JSON.stringify(v)); } catch {} };
  const abrir = (id: string) => { setAberta(id); setUltima(id); setAFalar(false); try { localStorage.setItem("cia_ultima", id); } catch {} window.scrollTo({ top: 0 }); };
  const atual = lista.find((x) => x.id === aberta);
  const prox = atual ? lista[lista.indexOf(atual) + 1] : undefined;
  const seguinte = lista.find((x) => x.id === ultima) || lista.find((x) => !vistas.includes(x.id)) || lista[0];
  const feitas = lista.filter((x) => vistas.includes(x.id)).length;
  const pct = Math.round((feitas / lista.length) * 100);
  const pilulas = (
    <div className={s.linguas} role="group" aria-label={t.lingua}>
      {LINGUAS.map((l) => (
        <button key={l.id} type="button" className={l.id === lingua ? s.linguaOn : s.lingua} aria-pressed={l.id === lingua} onClick={() => mudarLingua(l.id)}>{l.nome}</button>
      ))}
    </div>
  );

  if (atual) {
    const vista = vistas.includes(atual.id);
    return (
      <main className={s.pl} lang={lingua === "en" ? "en" : lingua === "br" ? "pt-BR" : "pt-PT"}>
        <div className={s.aulaTopo} style={{ backgroundImage: `linear-gradient(180deg,rgba(7,8,10,.2),#07080a 92%),url(/construtora-com-ia/thumbs/${atual.mod.id}.jpg)` }}>
          <button className={s.voltar} onClick={() => setAberta(null)}>{t.todas}</button>
          <span className={s.etq}>{t.modulo} {atual.mi} · {t.aula} {atual.ai + 1} · {atual.min} min</span>
          <h1>{atual.titulo}</h1>
        </div>
        {atual.video && (
          <div className={s.video}>
            <video key={`${atual.id}-${lingua}`} src={`/api/cia/video?s=${encodeURIComponent(sid)}&a=${atual.id}&l=${lingua}`} poster={`/construtora-com-ia/thumbs/${atual.mod.id}.jpg`} controls playsInline preload="metadata" />
            <div className={s.videoLinguas}><span className={s.leitorEtq}>{t.lingua}</span>{pilulas}</div>
            {t.videoNota && <p className={s.videoNota}>{t.videoNota}</p>}
          </div>
        )}
        {!atual.video && <div className={s.leitor}>
          <Professor aFalar={aFalar} />
          <div className={s.leitorTxt}>
            <span className={s.leitorEtq}>{t.audio}</span>
            {pilulas}
            <audio key={`${atual.id}-${lingua}`} src={`/api/cia/audio?s=${encodeURIComponent(sid)}&a=${atual.id}&l=${lingua}`} controls preload="metadata"
              onPlay={() => setAFalar(true)} onPause={() => setAFalar(false)} onEnded={() => setAFalar(false)} />
          </div>
        </div>}
        <article className={s.corpo} dangerouslySetInnerHTML={{ __html: atual.corpo }} />
        <div className={s.acoes}>
          <button className={vista ? s.btnSec : s.btn} onClick={() => guarda(vista ? vistas.filter((v) => v !== atual.id) : [...vistas, atual.id])}>{vista ? t.vista : t.marcar}</button>
          {prox && <button className={s.btn} onClick={() => { if (!vista) guarda([...vistas, atual.id]); abrir(prox.id); }}>{t.proxima}: {prox.titulo} →</button>}
          <a className={s.btnSec} href={`${kit}&l=${lingua}`}>{t.kit}</a>
        </div>
      </main>
    );
  }

  return (
    <main className={s.pl} lang={lingua === "en" ? "en" : lingua === "br" ? "pt-BR" : "pt-PT"}>
      <section className={s.hero}>
        <div className={s.heroTxt}>
          <span className={s.marca}>OBRASNET · ORIGINAL</span>
          <h1>Construtora com IA</h1>
          <p>{nome ? `${t.ola} ${nome}. ` : ""}{modulos.length} {t.modulos} · {lista.length} {t.aulas} · {t.resumo}</p>
          <div className={s.barraProg}><i style={{ width: `${pct}%` }} /></div>
          <small>{feitas} {t.de} {lista.length} {t.vistas}</small>
          <div className={s.heroBtns}>
            <button className={s.btnPlay} onClick={() => abrir(seguinte.id)}>▶ {feitas ? t.continuar : t.comecar}</button>
            <a className={s.btnSec} href={`${kit}&l=${lingua}`}>{t.kitBtn}</a>
            <a className={s.btnSec} href={`/api/membros/abrir?s=${encodeURIComponent(sid)}`}>{t.membros}</a>
            {kitCompleto && <a className={s.btnSec} href={kitCompleto}>{t.kit6}</a>}
          </div>
          <span className={s.proxima}>{t.aSeguir}: {seguinte.titulo}</span>
          <div className={s.heroLinguas}>{pilulas}</div>
        </div>
      </section>
      {modulos.map((m, mi) => (
        <section key={m.id} className={s.fila}>
          <h2>{t.modulo} {mi} · {m.titulo} {m.bloqueado && <span className={s.cadeado}>{t.completo}</span>} <small>{m.resumo}</small></h2>
          <div className={s.trilho}>
            {m.aulas.map((a, ai) => {
              const v = vistas.includes(a.id);
              return (
                <button key={a.id} className={s.card} onClick={() => (m.bloqueado ? (window.location.href = "mailto:orcamento@casaslsf.com?subject=Quero%20passar%20para%20a%20vers%C3%A3o%20Completo") : abrir(a.id))} style={m.bloqueado ? { opacity: .45 } : undefined}>
                  <span className={s.thumb} style={{ backgroundImage: `url(/construtora-com-ia/thumbs/${m.id}.jpg)`, backgroundPosition: `${20 + ai * 20}% 40%` }}>
                    <b className={s.num}>{ai + 1}</b>
                    {v && <i className={s.visto}>✓</i>}
                    <span className={s.play}>▶</span>
                  </span>
                  <span className={s.cardTit}>{a.titulo}</span>
                  <span className={s.cardMin}>{a.min} min{v ? ` · ${t.jaVista}` : ""}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <footer className={s.rod}>{t.duvidas} <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a> · OBRASNET UNIP LDA</footer>
    </main>
  );
}

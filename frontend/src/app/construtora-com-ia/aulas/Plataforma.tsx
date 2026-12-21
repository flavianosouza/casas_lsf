"use client";
import { useEffect, useMemo, useState } from "react";
import s from "./plataforma.module.css";

type Aula = { id: string; titulo: string; min: number; corpo: string; video?: string };
type Modulo = { id: string; titulo: string; resumo: string; aulas: Aula[]; bloqueado?: boolean };

// Área de alunos com aspeto de plataforma de streaming: capa grande, filas de aulas por módulo,
// "continuar a ver" e aulas vistas guardadas neste navegador.
export default function Plataforma({ modulos, kit, kitCompleto, nome, sid }: { modulos: Modulo[]; kit: string; kitCompleto: string; nome: string; sid: string }) {
  const lista = useMemo(() => modulos.filter((m) => !m.bloqueado).flatMap((m, mi) => m.aulas.map((a, ai) => ({ ...a, mi, ai, mod: m }))), [modulos]);
  const [vistas, setVistas] = useState<string[]>([]);
  const [aberta, setAberta] = useState<string | null>(null);
  const [ultima, setUltima] = useState<string | null>(null);
  useEffect(() => {
    try {
      setVistas(JSON.parse(localStorage.getItem("cia_vistas") || "[]"));
      setUltima(localStorage.getItem("cia_ultima"));
    } catch {}
  }, []);
  // A área de membros liga a uma aula concreta com #a=<id>.
  useEffect(() => {
    const h = window.location.hash.match(/^#a=([a-z0-9]+)$/);
    if (h && lista.some((x) => x.id === h[1])) setAberta(h[1]);
  }, [lista]);
  const guarda = (v: string[]) => { setVistas(v); try { localStorage.setItem("cia_vistas", JSON.stringify(v)); } catch {} };
  const abrir = (id: string) => { setAberta(id); setUltima(id); try { localStorage.setItem("cia_ultima", id); } catch {} window.scrollTo({ top: 0 }); };
  const atual = lista.find((x) => x.id === aberta);
  const prox = atual ? lista[lista.indexOf(atual) + 1] : undefined;
  const seguinte = lista.find((x) => x.id === ultima) || lista.find((x) => !vistas.includes(x.id)) || lista[0];
  const pct = Math.round((vistas.length / lista.length) * 100);

  if (atual) {
    const vista = vistas.includes(atual.id);
    return (
      <main className={s.pl}>
        <div className={s.aulaTopo} style={{ backgroundImage: `linear-gradient(180deg,rgba(7,8,10,.2),#07080a 92%),url(/construtora-com-ia/thumbs/${atual.mod.id}.jpg)` }}>
          <button className={s.voltar} onClick={() => setAberta(null)}>← Todas as aulas</button>
          <span className={s.etq}>Módulo {atual.mi} · Aula {atual.ai + 1} · {atual.min} min</span>
          <h1>{atual.titulo}</h1>
        </div>
        {atual.video && (
          <div className={s.video}><video key={atual.id} src={`/api/cia/video?s=${encodeURIComponent(sid)}&a=${atual.id}`} poster={`/construtora-com-ia/thumbs/${atual.mod.id}.jpg`} controls playsInline preload="metadata" /></div>
        )}
        <article className={s.corpo} dangerouslySetInnerHTML={{ __html: atual.corpo }} />
        <div className={s.acoes}>
          <button className={vista ? s.btnSec : s.btn} onClick={() => guarda(vista ? vistas.filter((v) => v !== atual.id) : [...vistas, atual.id])}>{vista ? "✓ Vista" : "Marcar como vista"}</button>
          {prox && <button className={s.btn} onClick={() => { if (!vista) guarda([...vistas, atual.id]); abrir(prox.id); }}>Próxima: {prox.titulo} →</button>}
          <a className={s.btnSec} href={kit}>Descarregar o kit</a>
        </div>
      </main>
    );
  }

  return (
    <main className={s.pl}>
      <section className={s.hero}>
        <div className={s.heroTxt}>
          <span className={s.marca}>OBRASNET · ORIGINAL</span>
          <h1>Construtora com IA</h1>
          <p>{nome ? `Olá ${nome}. ` : ""}{modulos.length} módulos · {lista.length} aulas · kit com 12 prompts mestre. O sistema de uma construtora real, passo a passo.</p>
          <div className={s.barraProg}><i style={{ width: `${pct}%` }} /></div>
          <small>{vistas.length} de {lista.length} aulas vistas</small>
          <div className={s.heroBtns}>
            <button className={s.btnPlay} onClick={() => abrir(seguinte.id)}>▶ {vistas.length ? "Continuar" : "Começar"}</button>
            <a className={s.btnSec} href={kit}>⬇ Kit de prompts</a>
            {kitCompleto && <a className={s.btnSec} href={kitCompleto}>⬇ Kit do módulo 6</a>}
          </div>
          <span className={s.proxima}>A seguir: {seguinte.titulo}</span>
        </div>
      </section>
      {modulos.map((m, mi) => (
        <section key={m.id} className={s.fila}>
          <h2>Módulo {mi} · {m.titulo} {m.bloqueado && <span className={s.cadeado}>🔒 Versão Completo</span>} <small>{m.resumo}</small></h2>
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
                  <span className={s.cardMin}>{a.min} min{v ? " · vista" : ""}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <footer className={s.rod}>Dúvidas? <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a> · OBRASNET UNIP LDA</footer>
    </main>
  );
}

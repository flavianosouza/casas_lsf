"use client";
import { useEffect, useMemo, useState } from "react";
import s from "./membros.module.css";

export type Acao = { rotulo: string; href: string };
export type Item = {
  id: string;
  fila: string;
  nome: string;
  meta: string;
  img: string;
  desc: string;
  estado: "teu" | "bloqueado" | "servico";
  chip: string;
  acoes: Acao[];
};
type AulaCurta = { id: string; titulo: string; min: number; mod: string; etq: string };
type Props = { nome: string; filas: { id: string; titulo: string; sub: string }[]; itens: Item[]; aulas: AulaCurta[]; cursoHref: string; kitHref: string };

const Cadeado = () => (
  <svg role="img" aria-label="Bloqueado" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);
const Certo = () => (
  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
);

// Área de membros com aspeto de plataforma de streaming: capa do curso, "continuar a ver"
// e uma fila por família de produtos. O que é da pessoa abre; o resto tem cadeado e preço.
export default function Membros({ nome, filas, itens, aulas, cursoHref, kitHref }: Props) {
  const [sel, setSel] = useState<Item | null>(null);
  const [vistas, setVistas] = useState<string[]>([]);
  const [ultima, setUltima] = useState<string | null>(null);
  useEffect(() => {
    try {
      setVistas(JSON.parse(localStorage.getItem("cia_vistas") || "[]"));
      setUltima(localStorage.getItem("cia_ultima"));
    } catch {}
  }, []);
  useEffect(() => {
    if (!sel) return;
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") setSel(null); };
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [sel]);

  // Aulas por ver, a começar pela última aberta.
  const proximas = useMemo(() => {
    const porVer = aulas.filter((a) => !vistas.includes(a.id));
    const i = porVer.findIndex((a) => a.id === ultima);
    return (i > 0 ? [...porVer.slice(i), ...porVer.slice(0, i)] : porVer).slice(0, 6);
  }, [aulas, vistas, ultima]);
  const temCurso = !!cursoHref;
  const feitas = aulas.filter((a) => vistas.includes(a.id)).length;
  const pct = aulas.length ? Math.round((feitas / aulas.length) * 100) : 0;
  const seguinte = proximas[0];

  return (
    <main className={s.pg}>
      <section className={s.hero}>
        <div className={s.heroTxt}>
          <span className={s.marca}>OBRASNET · ÁREA DE MEMBROS</span>
          <h1>Construtora com IA</h1>
          {temCurso ? (
            <>
              <p>{nome ? `Olá ${nome}. ` : ""}O sistema de uma construtora real, passo a passo, com o kit de 12 prompts mestre.</p>
              <div className={s.prog} role="img" aria-label={`${feitas} de ${aulas.length} aulas vistas`}><i style={{ width: `${pct}%` }} /></div>
              <small>{feitas} de {aulas.length} aulas vistas{seguinte ? ` · A seguir: ${seguinte.titulo}` : ""}</small>
              <div className={s.btns}>
                <a className={s.btnPlay} href={seguinte ? `${cursoHref}#a=${seguinte.id}` : cursoHref}>
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z" /></svg>
                  {feitas ? "Continuar" : "Começar"}
                </a>
                {kitHref && <a className={s.btnSec} href={kitHref}>Kit de prompts</a>}
              </div>
            </>
          ) : (
            <>
              <p>{nome ? `Olá ${nome}. ` : ""}O curso que mostra como uma construtora real usa a IA para vender, orçamentar e atender. Os teus produtos estão mais abaixo.</p>
              <div className={s.btns}>
                <a className={s.btnPlay} href="/construtora-com-ia">Conhecer o curso</a>
                <a className={s.btnSec} href="#filas">Ver os meus produtos</a>
              </div>
            </>
          )}
        </div>
      </section>

      {temCurso && proximas.length > 0 && (
        <section className={s.fila}>
          <h2>Continuar a ver</h2>
          <div className={s.trilho}>
            {proximas.map((a) => (
              <a key={a.id} className={s.card} href={`${cursoHref}#a=${a.id}`}>
                <span className={s.thumb} style={{ backgroundImage: `url(/construtora-com-ia/capas/pt/${a.id}.jpg)` }} />
                <span className={s.cardTit}>{a.titulo}</span>
                <span className={s.cardMeta}>{a.etq} · {a.min} min</span>
              </a>
            ))}
          </div>
        </section>
      )}

      <div id="filas">
        {filas.map((f) => {
          const lista = itens.filter((i) => i.fila === f.id).sort((a, b) => Number(b.estado === "teu") - Number(a.estado === "teu"));
          if (!lista.length) return null;
          return (
            <section key={f.id} className={s.fila}>
              <h2>{f.titulo} <small>{f.sub}</small></h2>
              <div className={s.trilho}>
                {lista.map((it) => (
                  <button key={it.id} type="button" className={s.card} onClick={() => setSel(it)}>
                    <span className={s.thumb} style={{ backgroundImage: `url(${it.img})` }}>
                      {it.estado === "bloqueado" && <span className={s.veu}><span className={s.cadeado}><Cadeado /></span></span>}
                      {it.estado === "teu" && <span className={s.teu}><Certo /> É teu</span>}
                      {it.chip && <span className={s.chip}>{it.chip}</span>}
                    </span>
                    <span className={s.cardTit}>{it.nome}</span>
                    <span className={s.cardMeta}>{it.meta}</span>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <footer className={s.rod}>
        Dúvidas? <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a> · <a href="/api/membros/abrir?sair=1">Sair</a> · OBRASNET UNIP LDA
      </footer>

      {sel && (
        <div className={s.fundo} onClick={() => setSel(null)}>
          <div className={s.folha} role="dialog" aria-modal="true" aria-label={sel.nome} onClick={(e) => e.stopPropagation()}>
            <div className={s.folhaImg} style={{ backgroundImage: `linear-gradient(0deg,#14161b 4%,rgba(20,22,27,0) 60%),url(${sel.img})` }}>
              <button type="button" className={s.fechar} aria-label="Fechar" onClick={() => setSel(null)}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <div className={s.folhaTxt}>
              <span className={s.estado}>{sel.estado === "teu" ? "DESBLOQUEADO" : sel.estado === "servico" ? "SERVIÇO" : "BLOQUEADO"}</span>
              <h3>{sel.nome}</h3>
              <p>{sel.desc}</p>
              {sel.acoes.map((a, i) => (
                <a key={a.href} className={i === 0 ? s.btnPlay : s.btnSec} href={a.href}>{a.rotulo}</a>
              ))}
              <span className={s.nota}>
                {sel.estado === "teu" ? "Já faz parte da tua conta." : sel.estado === "servico" ? "Feito à medida, a partir do teu projeto." : "Pagamento seguro pelo Stripe. Compra com o mesmo email e fica desbloqueado nesta área."}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

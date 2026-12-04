"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import MAPA from "./mapa.json";
import { PRODUTOS, TOTAL_MOBILIA, linkCarrinho, type Produto } from "./mobilia";
import s from "./planta.module.css";

/** Planta da casa vista de cima, mobilada e sem teto: toca num móvel (como num lugar do estádio) e abre o cartão com o preço. */

type Pt = [number, number];
type Peca = { chave: string; poly: Pt[]; cx: number; cy: number; area: number; bb: [number, number, number, number] };
type Vista = { k: number; x: number; y: number };

const W = MAPA.w;
const H = MAPA.h;
const IMG = "/moradia-t4-em-u/planta/planta-dia.webp";
const IMG_LEVE = "/moradia-t4-em-u/planta/planta-dia-leve.webp";
const fmt = (v: number) =>
  new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR", minimumFractionDigits: v < 1000 ? 2 : 0, maximumFractionDigits: v < 1000 ? 2 : 0 }).format(v);

function dentro(p: Pt, poly: Pt[]) {
  let d = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) d = !d;
  }
  return d;
}

const PECAS: Peca[] = Object.entries(MAPA.produtos as unknown as Record<string, number[][][]>).flatMap(([chave, polys]) =>
  polys.map((pl) => {
    const poly = pl.map((q) => [q[0], q[1]] as Pt);
    let a = 0, cx = 0, cy = 0;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const f = poly[j][0] * poly[i][1] - poly[i][0] * poly[j][1];
      a += f; cx += (poly[j][0] + poly[i][0]) * f; cy += (poly[j][1] + poly[i][1]) * f;
    }
    a /= 2;
    const xs = poly.map((q) => q[0]), ys = poly.map((q) => q[1]);
    const c: Pt = Math.abs(a) > 1 ? [cx / (6 * a), cy / (6 * a)] : [xs.reduce((t, v) => t + v, 0) / xs.length, ys.reduce((t, v) => t + v, 0) / ys.length];
    return { chave, poly, cx: c[0], cy: c[1], area: Math.abs(a), bb: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] as [number, number, number, number] };
  }),
);
const POR_CHAVE = new Map(PRODUTOS.map((p) => [p.chave, p]));
const NO_MAPA = PRODUTOS.filter((p) => PECAS.some((q) => q.chave === p.chave));
const ZONAS_MAPA = Array.from(new Set(NO_MAPA.map((p) => p.zona)));

function prenderEm(n: Vista, t: { w: number; h: number }): Vista {
  const kMin = Math.min(t.w / W, t.h / H), kMax = kMin * 7;
  const k = Math.min(kMax, Math.max(kMin, n.k));
  const lw = W * k, lh = H * k, m = 40;
  const x = lw <= t.w ? (t.w - lw) / 2 : Math.min(m, Math.max(t.w - lw - m, n.x));
  const y = lh <= t.h ? (t.h - lh) / 2 : Math.min(m, Math.max(t.h - lh - m, n.y));
  return { k, x, y };
}

function caixaDe(pecas: Peca[]): [number, number, number, number] {
  return [Math.min(...pecas.map((p) => p.bb[0])), Math.min(...pecas.map((p) => p.bb[1])), Math.max(...pecas.map((p) => p.bb[2])), Math.max(...pecas.map((p) => p.bb[3]))];
}

export default function PlantaLoja() {
  const caixa = useRef<HTMLDivElement>(null);
  const [tam, setTam] = useState({ w: 390, h: 520 });
  const [v, setV] = useState<Vista>({ k: 0.13, x: 0, y: 0 });
  const [anim, setAnim] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const [sobre, setSobre] = useState<{ chave: string; x: number; y: number } | null>(null);
  const [zona, setZona] = useState<string>("Tudo");
  const [lista, setLista] = useState<string[]>([]);
  const [dica, setDica] = useState(true);
  const [carregou, setCarregou] = useState(false);
  const ptrs = useRef(new Map<number, { x: number; y: number }>());
  const gesto = useRef<{ moveu: boolean; x0: number; y0: number; d0?: number; v0?: Vista; m0?: Pt }>({ moveu: false, x0: 0, y0: 0 });

  const kMin = useMemo(() => Math.min(tam.w / W, tam.h / H), [tam]);
  const kMax = kMin * 7;

  const prender = useCallback((n: Vista): Vista => prenderEm(n, tam), [tam]);

  const enquadrar = useCallback(
    (bb: [number, number, number, number] | null, folga = 1.35, altoUtil = 1) => {
      setAnim(true);
      if (!bb) { setV(prender({ k: kMin, x: 0, y: 0 })); return; }
      const bw = (bb[2] - bb[0]) * folga, bh = (bb[3] - bb[1]) * folga;
      const hu = tam.h * altoUtil;
      const k = Math.min(kMax, Math.max(kMin, Math.min(tam.w / bw, hu / bh)));
      const cx = (bb[0] + bb[2]) / 2, cy = (bb[1] + bb[3]) / 2;
      setV(prender({ k, x: tam.w / 2 - cx * k, y: hu / 2 - cy * k }));
    },
    [kMin, kMax, prender, tam],
  );

  useEffect(() => {
    const el = caixa.current;
    if (!el) return;
    const medir = () => {
      const t = { w: el.clientWidth, h: el.clientHeight };
      setTam(t);
      setAnim(false);
      setV((a) => { const k0 = Math.min(t.w / W, t.h / H); return prenderEm({ k: a.k < k0 * 1.02 || a.k === 0.13 ? k0 : a.k, x: a.x, y: a.y }, t); });
    };
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => { const t = setTimeout(() => setDica(false), 6000); return () => clearTimeout(t); }, []);

  const paraImagem = (cx: number, cy: number): Pt => {
    const r = caixa.current!.getBoundingClientRect();
    return [(cx - r.left - v.x) / v.k, (cy - r.top - v.y) / v.k];
  };
  const pecaEm = (p: Pt) => {
    const hits = PECAS.filter((q) => p[0] >= q.bb[0] && p[0] <= q.bb[2] && p[1] >= q.bb[1] && p[1] <= q.bb[3] && dentro(p, q.poly));
    if (hits.length) return hits.sort((a, b) => a.area - b.area)[0];
    // toque perto (dedo): a peça mais próxima a menos de 28 px no ecrã
    let melhor: Peca | null = null, dm = 28 / v.k;
    for (const q of PECAS) { const d = Math.hypot(q.cx - p[0], q.cy - p[1]); if (d < dm) { dm = d; melhor = q; } }
    return melhor;
  };

  const escolher = (chave: string, peca?: Peca) => {
    setSel(chave); setDica(false);
    const alvo = peca ?? PECAS.find((q) => q.chave === chave)!;
    const estreito = tam.w < 760;
    if (estreito) enquadrar(alvo.bb, 2.6, 0.6);
  };

  const onDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setAnim(false);
    const ps = [...ptrs.current.values()];
    if (ps.length === 1) gesto.current = { moveu: false, x0: e.clientX, y0: e.clientY, v0: v };
    if (ps.length === 2) {
      const r = caixa.current!.getBoundingClientRect();
      gesto.current = { moveu: true, x0: 0, y0: 0, d0: Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y), v0: v, m0: [(ps[0].x + ps[1].x) / 2 - r.left, (ps[0].y + ps[1].y) / 2 - r.top] };
    }
  };
  const onMove = (e: React.PointerEvent) => {
    if (!ptrs.current.has(e.pointerId)) {
      if (e.pointerType === "mouse") {
        const q = pecaEm(paraImagem(e.clientX, e.clientY));
        const r = caixa.current!.getBoundingClientRect();
        setSobre(q ? { chave: q.chave, x: e.clientX - r.left, y: e.clientY - r.top } : null);
      }
      return;
    }
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const ps = [...ptrs.current.values()], g = gesto.current;
    if (ps.length >= 2 && g.d0 && g.v0 && g.m0) {
      const r = caixa.current!.getBoundingClientRect();
      const d = Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y);
      const m: Pt = [(ps[0].x + ps[1].x) / 2 - r.left, (ps[0].y + ps[1].y) / 2 - r.top];
      const k = Math.min(kMax, Math.max(kMin, g.v0.k * (d / g.d0)));
      const ix = (g.m0[0] - g.v0.x) / g.v0.k, iy = (g.m0[1] - g.v0.y) / g.v0.k;
      setV(prender({ k, x: m[0] - ix * k, y: m[1] - iy * k }));
    } else if (ps.length === 1 && g.v0) {
      const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
      if (Math.hypot(dx, dy) > 6) g.moveu = true;
      if (g.moveu) setV(prender({ k: g.v0.k, x: g.v0.x + dx, y: g.v0.y + dy }));
    }
  };
  const onUp = (e: React.PointerEvent) => {
    const tinha = ptrs.current.size;
    ptrs.current.delete(e.pointerId);
    if (tinha === 1 && !gesto.current.moveu && e.type !== "pointercancel") {
      const q = pecaEm(paraImagem(e.clientX, e.clientY));
      if (q) escolher(q.chave, q);
      else setSel(null);
    }
    if (ptrs.current.size === 1) { const [p] = [...ptrs.current.values()]; gesto.current = { moveu: true, x0: p.x, y0: p.y, v0: v }; }
  };
  const onWheel = (e: React.WheelEvent) => {
    const r = caixa.current!.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    const k = Math.min(kMax, Math.max(kMin, v.k * Math.exp(-e.deltaY * 0.0015)));
    const ix = (mx - v.x) / v.k, iy = (my - v.y) / v.k;
    setAnim(false); setV(prender({ k, x: mx - ix * k, y: my - iy * k }));
  };
  useEffect(() => {
    const el = caixa.current;
    if (!el) return;
    const trava = (e: WheelEvent) => { if (e.ctrlKey || e.metaKey || el.matches(":hover")) e.preventDefault(); };
    el.addEventListener("wheel", trava, { passive: false });
    return () => el.removeEventListener("wheel", trava);
  }, []);
  const zoomBotao = (f: number) => {
    const mx = tam.w / 2, my = tam.h / 2, k = Math.min(kMax, Math.max(kMin, v.k * f));
    setAnim(true); setV(prender({ k, x: mx - ((mx - v.x) / v.k) * k, y: my - ((my - v.y) / v.k) * k }));
  };

  const irZona = (z: string) => {
    setZona(z); setSel(null);
    if (z === "Tudo") return enquadrar(null);
    const pecas = PECAS.filter((q) => POR_CHAVE.get(q.chave)?.zona === z);
    if (pecas.length) enquadrar(caixaDe(pecas), 1.25);
  };

  const p: Produto | undefined = sel ? POR_CHAVE.get(sel) : undefined;
  const idx = p ? NO_MAPA.findIndex((q) => q.chave === p.chave) : -1;
  const passo = (d: number) => {
    const n = NO_MAPA[(idx + d + NO_MAPA.length) % NO_MAPA.length];
    escolher(n.chave);
  };
  const naLista = (c: string) => lista.includes(c);
  const alternar = (c: string) => setLista((l) => (l.includes(c) ? l.filter((x) => x !== c) : [...l, c]));
  const itensLista = lista.map((c) => POR_CHAVE.get(c)!).filter(Boolean);
  const totalLista = itensLista.reduce((t, q) => t + (q.preco ?? 0) * q.qtd, 0);
  const destaque = sel ?? sobre?.chave ?? null;
  const r = (v.k < kMin * 1.6 ? 3.6 : 5) / v.k;

  return (
    <div className={s.loja}>
      <div className={s.zonas} role="tablist" aria-label="Divisões da casa">
        {["Tudo", ...ZONAS_MAPA].map((z) => (
          <button key={z} type="button" role="tab" aria-selected={zona === z} className={zona === z ? s.zonaOn : s.zona} onClick={() => irZona(z)}>
            {z}
          </button>
        ))}
      </div>

      <div
        ref={caixa}
        className={s.mapa}
        style={{ touchAction: v.k <= kMin * 1.02 ? "pan-y" : "none" }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={() => setSobre(null)}
        onWheel={onWheel}
        onDoubleClick={(e) => { const rr = caixa.current!.getBoundingClientRect(); const mx = e.clientX - rr.left, my = e.clientY - rr.top, k = Math.min(kMax, v.k * 2); setAnim(true); setV(prender({ k, x: mx - ((mx - v.x) / v.k) * k, y: my - ((my - v.y) / v.k) * k })); }}
        aria-label="Planta da moradia T4 em U vista de cima, com a mobília. Toca num móvel para ver o preço."
      >
        <div
          className={s.plano}
          style={{ width: W, height: H, transform: `translate3d(${v.x}px, ${v.y}px, 0) scale(${v.k})`, transition: anim ? "transform .55s cubic-bezier(.2,.8,.2,1)" : "none" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG_LEVE} alt="" width={W} height={H} className={s.img} draggable={false} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG} alt="Moradia T4 em U vista de cima, sem teto, com a mobília" width={W} height={H} className={s.img} style={{ opacity: carregou ? 1 : 0 }} onLoad={() => setCarregou(true)} draggable={false} />
          <svg className={s.svg} viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden>
            {destaque && <rect x={0} y={0} width={W} height={H} className={s.veu} />}
            {PECAS.map((q, i) => (
              <polygon key={i} points={q.poly.map((t) => t.join(",")).join(" ")} className={q.chave === sel ? s.polySel : q.chave === destaque ? s.polyOn : s.poly} />
            ))}
            {PECAS.map((q, i) => (
              <g key={"p" + i} className={q.chave === destaque ? s.pinOn : s.pin}>
                {q.chave === destaque && <circle cx={q.cx} cy={q.cy} r={r * 2.6} className={s.pinHalo} />}
                <circle cx={q.cx} cy={q.cy} r={r} className={s.pinPonto} style={{ strokeWidth: r * 0.4 }} />
              </g>
            ))}
          </svg>
        </div>

        {sobre && !sel && POR_CHAVE.get(sobre.chave) && (
          <div className={s.tip} style={{ left: sobre.x + 14, top: sobre.y + 14 }}>
            <b>{POR_CHAVE.get(sobre.chave)!.nome}</b>
            <span>{POR_CHAVE.get(sobre.chave)!.preco ? fmt(POR_CHAVE.get(sobre.chave)!.preco!) : "ver preço"}</span>
          </div>
        )}
        <div className={s.botoes} onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()}>
          <a href="/visita-t4/" className={`${s.andar} ${s.visita}`}>
            <b>▶</b> Visita guiada pela casa
          </a>
          <a href="/moradia-t4-em-u/andar" className={s.andar}>
            <b>3D</b> Andar livre em 3D
          </a>
        </div>
        {dica && <div className={s.dica}>Toca num móvel para ver o preço</div>}
        <div className={s.zoom}>
          <button type="button" onClick={() => zoomBotao(1.6)} aria-label="Aproximar">+</button>
          <button type="button" onClick={() => zoomBotao(1 / 1.6)} aria-label="Afastar">−</button>
          <button type="button" onClick={() => irZona("Tudo")} aria-label="Ver a casa toda">⤢</button>
        </div>

        {p && (
          <div className={s.cartao} role="dialog" aria-label={p.nome} onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()}>
            <div className={s.navega}>
              <span className={s.zonaTag}>{p.zona}</span>
              <button type="button" onClick={() => passo(-1)} aria-label="Peça anterior">‹</button>
              <span>{idx + 1}/{NO_MAPA.length}</span>
              <button type="button" onClick={() => passo(1)} aria-label="Peça seguinte">›</button>
              <button type="button" className={s.fechar} onClick={() => setSel(null)} aria-label="Fechar">×</button>
            </div>
            <div className={s.cartaoTopo}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/moradia-t4-em-u/loja/${p.chave}.webp`} alt={p.nome} className={s.foto} />
              <div className={s.cartaoTxt}>
                <h3>{p.nome}</h3>
                <div className={s.preco}>
                  {p.preco ? <strong>{fmt(p.preco)}</strong> : <strong>ver preço</strong>}
                  {p.qtd > 1 && p.preco ? <small>{p.qtd} na casa · {fmt(p.preco * p.qtd)}</small> : <small>na casa: {p.qtd}</small>}
                </div>
              </div>
            </div>
            <div className={s.cartaoBotoes}>
              <a href={p.link} target="_blank" rel="sponsored nofollow noopener" className={s.comprar}>Comprar na Amazon</a>
              <button type="button" className={naLista(p.chave) ? s.listaOn : s.lista} onClick={() => alternar(p.chave)}>
                {naLista(p.chave) ? "✓ Na lista" : "+ À lista"}
              </button>
            </div>
          </div>
        )}
      </div>

      <div className={s.barra}>
        {itensLista.length > 0 ? (
          <>
            <div><b>A tua lista · {itensLista.length} {itensLista.length === 1 ? "peça" : "peças"}</b><span>{fmt(totalLista)}</span></div>
            <a href={linkCarrinho(itensLista.map((q) => ({ asin: q.asin, qtd: q.qtd })))} target="_blank" rel="sponsored nofollow noopener" className={s.carrinho}>Pôr no carrinho Amazon</a>
          </>
        ) : (
          <>
            <div><b>Mobilar a casa toda · {PRODUTOS.length} produtos</b><span>{fmt(TOTAL_MOBILIA)}</span></div>
            <a href={linkCarrinho(PRODUTOS.map((q) => ({ asin: q.asin, qtd: q.qtd })))} target="_blank" rel="sponsored nofollow noopener" className={s.carrinho}>Pôr tudo no carrinho</a>
          </>
        )}
      </div>
    </div>
  );
}

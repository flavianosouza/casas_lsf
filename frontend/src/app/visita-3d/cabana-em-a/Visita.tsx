"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUp, MessageCircle, Moon, Sun, X } from "lucide-react";
import s from "./visita.module.css";
import { BASE, DIVISOES, PLANTA_H, PLANTA_W, SOL, WHATSAPP } from "./dados";
import { ENTRADA, PRONTOS } from "./pontos";
import dynamic from "next/dynamic";

const Pano360 = dynamic(() => import("./Pano360"), { ssr: false });

type Fase = "fora" | "entrar" | "planta" | "voar" | "divisao" | "p360" | "estrutura" | "sol";

const pct = (v: number, t: number) => `${(v / t) * 100}%`;

export default function Visita() {
  const [fase, setFase] = useState<Fase>("fora");
  const [noite, setNoite] = useState(false);
  const [div, setDiv] = useState(0);
  const [foto, setFoto] = useState(0);
  const [alvo, setAlvo] = useState<{ tx: number; ty: number; sc: number } | null>(null);
  const [estacao, setEstacao] = useState<"verao" | "inverno">("verao");
  const [vista, setVista] = useState(false); // zonas já acenderam uma vez
  const [carregar, setCarregar] = useState(false); // fotos das divisões só depois de tocar em entrar
  const plantaRef = useRef<HTMLDivElement>(null);
  const palcoRef = useRef<HTMLDivElement>(null);
  const toque = useRef<number | null>(null);

  // sem scroll da página por trás da visita
  useEffect(() => {
    const h = document.documentElement;
    const antes = h.style.overflow;
    h.style.overflow = "hidden";
    return () => {
      h.style.overflow = antes;
    };
  }, []);

  // depois de as zonas acenderem uma vez, ficam só com o contorno
  useEffect(() => {
    if (fase !== "planta") return;
    const t = setTimeout(() => setVista(true), 2200);
    return () => clearTimeout(t);
  }, [fase]);

  const entrar = useCallback(() => {
    if (fase !== "fora") return;
    setFase("entrar");
    setCarregar(true);
    setTimeout(() => setFase("planta"), 2300);
  }, [fase]);

  const abrir = useCallback((i: number) => {
    const d = DIVISOES[i];
    const el = plantaRef.current;
    setDiv(i);
    setFoto(0);
    if (!d.zona || !el) {
      const e0 = ENTRADA[d.id];
      setFase(e0 && PRONTOS.has(e0) ? "p360" : "divisao");
      return;
    }
    const r = { width: el.offsetWidth, height: el.offsetHeight }; // tamanho sem rotação nem escala
    const [x0, y0, x1, y1] = d.zona;
    const cx = ((x0 + x1) / 2 / PLANTA_W) * r.width;
    const cy = ((y0 + y1) / 2 / PLANTA_H) * r.height;
    const zw = ((x1 - x0) / PLANTA_W) * r.width;
    const zh = ((y1 - y0) / PLANTA_H) * r.height;
    const pr = palcoRef.current?.getBoundingClientRect() ?? { width: window.innerWidth, height: window.innerHeight };
    const sc = Math.min(3.2, Math.min(pr.width / zw, pr.height / zh) * 0.95);
    setAlvo({ tx: r.width / 2 - cx, ty: r.height / 2 - cy, sc });
    setFase("voar");
    const e360 = ENTRADA[d.id];
    setTimeout(() => setFase(e360 && PRONTOS.has(e360) ? "p360" : "divisao"), 650);
  }, []);

  const voltar = useCallback(() => {
    setFase("planta");
    setTimeout(() => setAlvo(null), 30);
  }, []);

  const d = DIVISOES[div];
  const f = d.fotos[foto];
  const total = DIVISOES.reduce((n, x) => n + x.fotos.length, 0);
  const indice = DIVISOES.slice(0, div).reduce((n, x) => n + x.fotos.length, 0) + foto;

  const passo = useCallback(
    (dir: 1 | -1) => {
      let di = div, fi = foto + dir;
      if (fi >= DIVISOES[di].fotos.length) { di = (di + 1) % DIVISOES.length; fi = 0; }
      if (fi < 0) { di = (di - 1 + DIVISOES.length) % DIVISOES.length; fi = DIVISOES[di].fotos.length - 1; }
      setDiv(di);
      setFoto(fi);
    },
    [div, foto]
  );

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (fase === "divisao") {
        if (e.key === "ArrowRight") passo(1);
        if (e.key === "ArrowLeft") passo(-1);
        if (e.key === "Escape") voltar();
      } else if ((fase === "estrutura" || fase === "sol") && e.key === "Escape") setFase("planta");
      else if (fase === "fora" && (e.key === "Enter" || e.key === " ")) entrar();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [fase, passo, voltar, entrar]);

  const naPlanta = fase === "planta" || fase === "voar";
  const transf = fase === "voar" || fase === "divisao" || fase === "p360" ? alvo : null;
  const sol = SOL[estacao];

  return (
    <div className={s.raiz} data-fase={fase}>
      <div className={s.fundoLargo} style={{ backgroundImage: `url(${BASE}/fora-dia.webp)` }} aria-hidden />
      <div className={s.palco} ref={palcoRef}>
      {/* 1. a casa na serra, dia ou noite */}
      <div className={s.camada} data-on={fase === "fora" || fase === "entrar"} onClick={entrar} role="presentation">
        <div className={s.heroi} data-entrar={fase === "entrar"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/fora-dia.webp`} alt="Cabana em A em LSF num prado da serra, com a empena de vidro e varanda de madeira" className={s.cheia} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/fora-noite.webp`} alt="A mesma cabana à noite, com as luzes acesas" className={s.cheia} data-on={noite} />
        </div>
        <div className={s.sombraBaixo} />
        <div className={s.topo}>
          <Link href="/" className={s.marca} onClick={(e) => e.stopPropagation()}>casaslsf.com</Link>
          <button
            className={s.diaNoite}
            onClick={(e) => { e.stopPropagation(); setNoite((n) => !n); }}
            aria-label={noite ? "Ver de dia" : "Ver à noite"}
          >
            <span data-on={!noite}><Sun size={15} /> Dia</span>
            <span data-on={noite}><Moon size={15} /> Noite</span>
          </button>
        </div>
        <div className={s.abertura}>
          <p className={s.sobre}>Visita 3D · OBRASNET</p>
          <h1 className={s.titulo}>Cabana em A</h1>
          <p className={s.ficha}>T2 · base 8 × 9 m · estrutura em aço leve (LSF)</p>
          <button className={s.entrar} onClick={(e) => { e.stopPropagation(); entrar(); }}>Toca para entrar</button>
        </div>
      </div>

      {/* 2-3. vista de cima e planta: tocar numa divisão */}
      <div className={`${s.camada} ${s.fundoPlanta}`} data-on={fase !== "fora"}>
        <div
          ref={plantaRef}
          className={s.planta}
          data-entra={fase === "entrar"}
          style={transf ? { transform: `translate(${transf.tx}px, ${transf.ty}px) scale(${transf.sc})` } : undefined}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/planta.webp`} alt="Planta realista do rés-do-chão vista de cima: sala, cozinha, casa de banho, quarto e varanda" className={s.cheia} />
          {DIVISOES.map((x, i) =>
            x.zona ? (
              <button
                key={x.id}
                className={s.zona}
                data-viva={naPlanta}
                data-vista={vista}
                style={{
                  left: pct(x.zona[0], PLANTA_W), top: pct(x.zona[1], PLANTA_H),
                  width: pct(x.zona[2] - x.zona[0], PLANTA_W), height: pct(x.zona[3] - x.zona[1], PLANTA_H),
                  ["--cor" as string]: x.cor, animationDelay: `${300 + i * 180}ms`,
                }}
                onClick={() => naPlanta && abrir(i)}
                aria-label={`Entrar: ${x.nome}`}
              >
                <span className={s.etiqueta}>{x.nome}</span>
              </button>
            ) : null
          )}
          <button
            className={s.mezanino}
            data-viva={naPlanta}
            style={{ left: pct(642, PLANTA_W), top: pct(1000, PLANTA_H) }}
            onClick={() => naPlanta && abrir(DIVISOES.findIndex((x) => x.id === "quarto2"))}
            aria-label="Subir ao mezanino: Quarto 2"
          >
            <ArrowUp size={14} /> Quarto 2
          </button>
        </div>
        <div className={s.planoTopo} data-on={fase === "planta"}>
          <button className={s.icone} onClick={() => setFase("fora")} aria-label="Voltar a ver a casa por fora"><ArrowLeft size={18} /></button>
          <span>Toca numa divisão</span>
        </div>
        <div className={s.barra} data-on={fase === "planta"}>
          <button className={s.chip} onClick={() => setFase("estrutura")}>Ver a estrutura LSF</button>
          <button className={s.chip} onClick={() => setFase("sol")}><Sun size={14} /> O sol</button>
          <a className={s.cta} href={WHATSAPP} target="_blank" rel="noopener"><MessageCircle size={16} /> Quero uma casa assim</a>
        </div>
      </div>

      {/* 3b. vista de cima por cima da planta: o telhado abre-se ao meio */}
      <div className={s.camada} data-on={fase === "entrar"} aria-hidden>
        <div className={s.telhado}>
          {(["e", "d"] as const).map((l) => (
            <div key={l} className={s.metade} data-lado={l}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${BASE}/cima.webp`} alt="" />
            </div>
          ))}
        </div>
      </div>

      {/* 4. dentro da divisão */}
      <div
        className={s.camada}
        data-on={fase === "divisao"}
        onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (toque.current === null) return;
          const dx = e.changedTouches[0].clientX - toque.current;
          toque.current = null;
          if (Math.abs(dx) > 45) passo(dx < 0 ? 1 : -1);
        }}
      >
        {carregar &&
          DIVISOES.flatMap((x, i) =>
            x.fotos.map((p, j) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.src} src={p.src} alt={p.alt} className={`${s.cheia} ${s.foto}`} data-on={fase === "divisao" && i === div && j === foto} />
            ))
          )}
        <div className={s.sombraBaixo} />
        <div className={s.topo}>
          <button className={s.icone} onClick={voltar} aria-label="Voltar à planta"><X size={18} /></button>
          <div className={s.pontos} aria-hidden>
            {Array.from({ length: total }, (_, k) => <i key={k} data-on={k === indice} />)}
          </div>
        </div>
        <button className={`${s.seta} ${s.setaE}`} onClick={() => passo(-1)} aria-label="Anterior"><ArrowLeft size={18} /></button>
        <button className={`${s.seta} ${s.setaD}`} onClick={() => passo(1)} aria-label="Seguinte"><ArrowLeft size={18} style={{ transform: "rotate(180deg)" }} /></button>
        <div className={s.cartao} key={`${div}-${foto}`}>
          <h2 style={{ ["--cor" as string]: d.cor }}>{d.nome}</h2>
          <p>{f.facto}</p>
          <a className={s.cta} href={WHATSAPP} target="_blank" rel="noopener"><MessageCircle size={16} /> Quero uma casa assim</a>
        </div>
      </div>

      {/* 4b. vista 360° com pontos para andar */}
      {fase === "p360" && (
        <div className={s.camada} data-on="true">
          <Pano360 inicio={ENTRADA[d.id]} onFechar={voltar} />
        </div>
      )}

      {/* 5. extras */}
      <div className={`${s.camada} ${s.fundoEscuro}`} data-on={fase === "estrutura"}>
        {fase === "estrutura" && (
          <video className={s.cheia} src={`${BASE}/estrutura.mp4`} poster={`${BASE}/estrutura.webp`} autoPlay muted loop playsInline />
        )}
        <div className={s.sombraBaixo} />
        <div className={s.topo}>
          <button className={s.icone} onClick={() => setFase("planta")} aria-label="Voltar à planta"><X size={18} /></button>
        </div>
        <div className={s.cartao}>
          <h2 style={{ ["--cor" as string]: "#FFE600" }}>A estrutura LSF</h2>
          <p>O esqueleto é todo em aço leve galvanizado: um pórtico em A a cada 60 cm, montado sobre a laje.</p>
        </div>
      </div>

      <div className={`${s.camada} ${s.fundoEscuro}`} data-on={fase === "sol"}>
        <div className={s.desfoque} style={{ backgroundImage: `url(${BASE}/corte-${estacao}.webp)` }} />
        <div className={s.corte}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/corte-verao.webp`} alt="Corte ao comprido da cabana no verão" className={s.cheia} data-on={estacao === "verao"} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${BASE}/corte-inverno.webp`} alt="Corte ao comprido da cabana no inverno" className={s.cheia} data-on={estacao === "inverno"} />
          <svg viewBox="0 0 1088 1088" className={s.raios} key={estacao} aria-hidden>
            <defs>
              <linearGradient id="gsol" gradientUnits="userSpaceOnUse" x1={sol.g[0]} y1={sol.g[1]} x2={sol.g[2]} y2={sol.g[3]}>
                <stop offset="0" stopColor="#FFF1B8" stopOpacity=".15" />
                <stop offset=".4" stopColor="#FFD86B" stopOpacity=".55" />
                <stop offset="1" stopColor="#FFB547" stopOpacity=".8" />
              </linearGradient>
              <filter id="fsol" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
            </defs>
            <polygon points={sol.pts} fill="url(#gsol)" filter="url(#fsol)" />
          </svg>
        </div>
        <div className={s.topo}>
          <button className={s.icone} onClick={() => setFase("planta")} aria-label="Voltar à planta"><X size={18} /></button>
          <div className={s.diaNoite} role="group" aria-label="Estação do ano">
            <button data-on={estacao === "verao"} onClick={() => setEstacao("verao")}><Sun size={14} /> Verão</button>
            <button data-on={estacao === "inverno"} onClick={() => setEstacao("inverno")}>Inverno</button>
          </div>
        </div>
        <div className={s.cartao}>
          <h2 style={{ ["--cor" as string]: "#FFB547" }}>O sol</h2>
          <p>{sol.texto}</p>
        </div>
      </div>
      </div>
    </div>
  );
}

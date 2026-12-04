"use client";

import { useEffect, useRef, useState } from "react";
import MAPA from "../mapa.json";
import PASSO from "./passagem.json";
import { PRODUTOS, type Produto } from "../mobilia";
import s from "./andar.module.css";

/** Andar dentro da T4 em U: 3D fotográfico (Gaussian splatting) treinado a partir do Blender, com os produtos clicáveis. */

const SPLAT = "/moradia-t4-em-u/3d/casa.spz";
const MINI = "/moradia-t4-em-u/planta/planta-dia-leve.webp";
const OLHOS = 1.6;
const POR_CHAVE = new Map(PRODUTOS.map((p) => [p.chave, p]));
const DIV: [string, number, number, number, number][] = [
  ["Suíte", 0.3, 0.3, 5.0, 4.5], ["Closet", 0.3, 4.62, 2.4, 7.3], ["Casa de banho da suíte", 2.52, 4.62, 5.0, 7.3], ["Escritório", 1.57, 7.42, 5.0, 11.78],
  ["Corredor", 0.3, 7.42, 1.45, 13.0], ["Corredor", 0.3, 11.9, 5.42, 13.0], ["Garagem", 0.3, 13.12, 5.3, 18.3], ["Quarto 2", 14.6, 0.3, 19.3, 3.5],
  ["Quarto 3", 14.6, 3.62, 18.03, 6.92], ["Quarto 4", 14.6, 7.04, 18.03, 10.34], ["Casa de banho", 14.6, 10.46, 18.03, 12.8], ["Corredor", 18.15, 3.62, 19.3, 14.1],
  ["Corredor", 14.18, 12.92, 19.3, 14.1], ["Lavandaria", 14.3, 14.22, 16.9, 18.3], ["Despensa", 17.02, 14.22, 19.3, 18.3], ["Sala e jantar", 5.42, 11.9, 14.18, 16.0],
  ["Hall de entrada", 5.42, 16.12, 7.6, 18.3], ["WC social", 7.72, 16.12, 9.3, 18.3], ["Cozinha", 9.42, 16.12, 14.18, 18.3],
];
const ondeEstou = (x: number, y: number) => {
  for (const [n, a, b, c, d] of DIV) if (x >= a && x <= c && y >= b && y <= d) return n;
  if (x > 5 && x < 14.5 && y > -1.5 && y < 11.8) return "Pátio e piscina";
  if (y > 18.4) return "Entrada e garagem";
  return "Jardim";
};
type Pino = { chave: string; x: number; y: number; z: number };
const PINOS: Pino[] = Object.entries((MAPA as unknown as { pecas3d?: Record<string, number[][]> }).pecas3d ?? {}).flatMap(([chave, l]) =>
  l.map(([z0, z1, cx, cy]) => ({ chave, x: cx, y: cy, z: Math.min(Math.max(z1 + 0.12, z0 + 0.3), 2.5) })),
);
const fmt = (v: number) => new Intl.NumberFormat("pt-PT", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);

export default function Andar3D() {
  const palco = useRef<HTMLDivElement>(null);
  const camadaPinos = useRef<HTMLDivElement>(null);
  const ponto = useRef<HTMLDivElement>(null);
  const [prog, setProg] = useState(0);
  const [pronto, setPronto] = useState(false);
  const [erro, setErro] = useState("");
  const [onde, setOnde] = useState("Sala e jantar");
  const [sel, setSel] = useState<Produto | null>(null);
  const [ajuda, setAjuda] = useState(true);
  const joy = useRef({ x: 0, y: 0, ativo: false, id: -1, ox: 0, oy: 0 });
  const [joyVis, setJoyVis] = useState<{ x: number; y: number; dx: number; dy: number } | null>(null);
  const irPara = useRef<((x: number, y: number) => void) | null>(null);

  useEffect(() => {
    let vivo = true;
    let parar = () => {};
    (async () => {
      const THREE = await import("three");
      const { SparkRenderer, SplatMesh } = await import("@sparkjsdev/spark");
      const el = palco.current!;
      const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(el.clientWidth, el.clientHeight);
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#cfe3f2");
      const cam = new THREE.PerspectiveCamera(72, el.clientWidth / el.clientHeight, 0.05, 300);
      cam.rotation.order = "YXZ";
      const spark = new SparkRenderer({ renderer });
      scene.add(spark);
      const casa = new SplatMesh({
        url: SPLAT,
        onProgress: (e: ProgressEvent) => { if (e.total) setProg(Math.round((100 * e.loaded) / e.total)); },
      });
      casa.rotation.x = -Math.PI / 2;               // Blender (Z para cima) -> three (Y para cima)
      scene.add(casa);
      casa.initialized.then(() => vivo && setPronto(true)).catch(() => vivo && setErro("Não foi possível carregar o 3D."));

      // mapa de passagem (1 px = 5 cm): branco = dá para andar
      const livre = await new Promise<(x: number, y: number) => boolean>((res) => {
        const im = new Image(); im.src = "/moradia-t4-em-u/3d/passagem.png";
        im.onload = () => {
          const c = document.createElement("canvas"); c.width = im.width; c.height = im.height;
          const cx = c.getContext("2d")!; cx.drawImage(im, 0, 0); const d = cx.getImageData(0, 0, c.width, c.height).data;
          res((x, y) => {
            const i = Math.floor((x - PASSO.x0) / PASSO.ps), j = Math.floor((y - PASSO.y0) / PASSO.ps);
            if (i < 0 || j < 0 || i >= c.width || j >= c.height) return false;
            return d[(j * c.width + i) * 4] > 128;
          });
        };
        im.onerror = () => res(() => true);
      });
      const pode = (x: number, y: number) => {
        const r = 0.22;
        return livre(x, y) && livre(x + r, y) && livre(x - r, y) && livre(x, y + r) && livre(x, y - r);
      };
      const vista = (x0: number, y0: number, x1: number, y1: number) => {
        const d = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(d / 0.08);
        for (let k = 1; k < n - 6; k++) if (!livre(x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n)) return false;
        return true;
      };

      // posição na planta (x, y) e direção: começa na sala a olhar para o pátio
      // th = rotação da câmara (three); frente na planta = (sin th, cos th). Começa entre a cozinha e o jantar, a olhar para a sala e o pátio.
      const q = new URLSearchParams(window.location.search);
      let px = Number(q.get("x") ?? 12.9), py = Number(q.get("y") ?? 15.55), th = Number(q.get("r") ?? Math.atan2(-4.3, -3.0)), pitch = -0.08;
      irPara.current = (x, y) => { if (pode(x, y)) { px = x; py = y; } };
      const teclas = new Set<string>();
      const kd = (e: KeyboardEvent) => { teclas.add(e.key.toLowerCase()); };
      const ku = (e: KeyboardEvent) => { teclas.delete(e.key.toLowerCase()); };
      window.addEventListener("keydown", kd); window.addEventListener("keyup", ku);
      // olhar: arrastar
      let arr: { id: number; x: number; y: number } | null = null;
      const pd = (e: PointerEvent) => { if (joy.current.ativo && joy.current.id === e.pointerId) return; arr = { id: e.pointerId, x: e.clientX, y: e.clientY }; setAjuda(false); };
      const pm = (e: PointerEvent) => {
        if (!arr || arr.id !== e.pointerId) return;
        th += (e.clientX - arr.x) * 0.0042; pitch = Math.max(-1.2, Math.min(1.2, pitch - (e.clientY - arr.y) * 0.0042));
        arr = { id: e.pointerId, x: e.clientX, y: e.clientY };
      };
      const pu = (e: PointerEvent) => { if (arr && arr.id === e.pointerId) arr = null; };
      renderer.domElement.addEventListener("pointerdown", pd); window.addEventListener("pointermove", pm); window.addEventListener("pointerup", pu); window.addEventListener("pointercancel", pu);
      const ro = new ResizeObserver(() => { renderer.setSize(el.clientWidth, el.clientHeight); cam.aspect = el.clientWidth / el.clientHeight; cam.updateProjectionMatrix(); });
      ro.observe(el);

      let ult = performance.now(), nomeAtual = "";
      const v3 = new THREE.Vector3();
      renderer.setAnimationLoop(() => {
        const t = performance.now(), dt = Math.min(0.05, (t - ult) / 1000); ult = t;
        // movimento (teclado ou joystick), na direção para onde se olha
        let f = 0, l = 0;
        if (teclas.has("w") || teclas.has("arrowup")) f += 1;
        if (teclas.has("s") || teclas.has("arrowdown")) f -= 1;
        if (teclas.has("a") || teclas.has("arrowleft")) l += 1;
        if (teclas.has("d") || teclas.has("arrowright")) l -= 1;
        if (joy.current.ativo) { f += -joy.current.y; l += -joy.current.x; }
        if (f || l) {
          const vel = 1.5 * dt, n = Math.hypot(f, l) > 1 ? Math.hypot(f, l) : 1;
          // frente na planta = (sin th, cos th); direita = (-cos th, sin th)
          const dx = ((Math.sin(th) * f + Math.cos(th) * l) / n) * vel, dy = ((Math.cos(th) * f - Math.sin(th) * l) / n) * vel;
          if (pode(px + dx, py + dy)) { px += dx; py += dy; } else if (pode(px + dx, py)) px += dx; else if (pode(px, py + dy)) py += dy;
          setAjuda(false);
        }
        // camara: planta (x, y, z) -> Blender (-x, y, z) -> three (-x, z, -y)
        cam.position.set(-px, OLHOS, -py);
        cam.rotation.set(pitch, th, 0);
        renderer.render(scene, cam);
        // pinos dos produtos (HTML por cima do 3D)
        const camada = camadaPinos.current;
        if (camada) {
          const W = el.clientWidth, H = el.clientHeight;
          PINOS.forEach((q, i) => {
            const div = camada.children[i] as HTMLElement | undefined;
            if (!div) return;
            const d = Math.hypot(q.x - px, q.y - py);
            v3.set(-q.x, q.z, -q.y).project(cam);
            const ok = d < 6.5 && d > 0.5 && v3.z < 1 && Math.abs(v3.x) < 1.05 && Math.abs(v3.y) < 1.05 && vista(px, py, q.x, q.y);
            if (!ok) { div.style.opacity = "0"; div.style.pointerEvents = "none"; return; }
            div.style.opacity = "1"; div.style.pointerEvents = "auto";
            div.style.transform = `translate(${((v3.x + 1) / 2) * W}px, ${((1 - v3.y) / 2) * H}px) translate(-50%, -50%) scale(${Math.max(0.7, 1.25 - d * 0.08)})`;
          });
        }
        if (ponto.current) { ponto.current.style.left = `${((px + 1.5) / 22.6) * 100}%`; ponto.current.style.top = `${((py + 2.5) / 25) * 100}%`; ponto.current.style.transform = `translate(-50%, -50%) rotate(${Math.atan2(Math.cos(th), Math.sin(th))}rad)`; }
        const n = ondeEstou(px, py);
        if (n !== nomeAtual) { nomeAtual = n; setOnde(n); }
      });
      parar = () => {
        renderer.setAnimationLoop(null); ro.disconnect();
        window.removeEventListener("keydown", kd); window.removeEventListener("keyup", ku);
        window.removeEventListener("pointermove", pm); window.removeEventListener("pointerup", pu); window.removeEventListener("pointercancel", pu);
        renderer.dispose(); el.removeChild(renderer.domElement);
      };
    })().catch(() => setErro("Este telemóvel não conseguiu abrir o 3D."));
    return () => { vivo = false; parar(); };
  }, []);

  const jd = (e: React.PointerEvent) => {
    e.stopPropagation(); (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    joy.current = { x: 0, y: 0, ativo: true, id: e.pointerId, ox: e.clientX, oy: e.clientY }; setJoyVis({ x: e.clientX, y: e.clientY, dx: 0, dy: 0 }); setAjuda(false);
  };
  const jm = (e: React.PointerEvent) => {
    const j = joy.current; if (!j.ativo || j.id !== e.pointerId) return;
    let dx = e.clientX - j.ox, dy = e.clientY - j.oy; const m = Math.hypot(dx, dy), R = 46;
    if (m > R) { dx = (dx * R) / m; dy = (dy * R) / m; }
    j.x = dx / R; j.y = dy / R; setJoyVis({ x: j.ox, y: j.oy, dx, dy });
  };
  const ju = (e: React.PointerEvent) => { if (joy.current.id === e.pointerId) { joy.current = { x: 0, y: 0, ativo: false, id: -1, ox: 0, oy: 0 }; setJoyVis(null); } };
  const mini = (e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = -1.5 + ((e.clientX - r.left) / r.width) * 22.6, y = -2.5 + ((e.clientY - r.top) / r.height) * 25;
    irPara.current?.(x, y);
  };

  return (
    <div className={s.tela}>
      <div ref={palco} className={s.palco} />
      <div ref={camadaPinos} className={s.pinos}>
        {PINOS.map((q, i) => (
          <button key={i} type="button" className={s.pino} style={{ opacity: 0 }} onClick={() => setSel(POR_CHAVE.get(q.chave) ?? null)} aria-label={POR_CHAVE.get(q.chave)?.nome}>
            <i />
          </button>
        ))}
      </div>

      <div className={s.topo}>
        <a href="/moradia-t4-em-u" className={s.voltar}>‹ Voltar</a>
        <span className={s.onde}><i />{onde}</span>
      </div>
      <button type="button" className={s.mini} onClick={mini} aria-label="Planta: toca para ir para esse sítio">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={MINI} alt="" />
        <div ref={ponto} className={s.eu}><b /></div>
      </button>

      <div className={s.zonaJoy} onPointerDown={jd} onPointerMove={jm} onPointerUp={ju} onPointerCancel={ju}>
        {joyVis ? (
          <div className={s.joy} style={{ left: joyVis.x, top: joyVis.y }}><b style={{ transform: `translate(${joyVis.dx}px, ${joyVis.dy}px)` }} /></div>
        ) : (
          <div className={s.joyFixo}><b /></div>
        )}
      </div>
      {ajuda && pronto && <div className={s.ajuda}>Arrasta para olhar · usa o círculo para andar · toca nos pontos laranja para ver o preço</div>}

      {!pronto && !erro && (
        <div className={s.carregar}>
          <b>A preparar a casa em 3D…</b>
          <div className={s.barra}><i style={{ width: `${prog}%` }} /></div>
          <small>{prog ? `${prog}%` : "a ligar"}</small>
        </div>
      )}
      {erro && <div className={s.carregar}><b>{erro}</b><a href="/moradia-t4-em-u">Voltar à página da casa</a></div>}

      {sel && (
        <div className={s.cartao} role="dialog" aria-label={sel.nome}>
          <button type="button" className={s.fechar} onClick={() => setSel(null)} aria-label="Fechar">×</button>
          <div className={s.cartaoTopo}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/moradia-t4-em-u/loja/${sel.chave}.webp`} alt="" />
            <div>
              <small>{sel.zona}</small>
              <h3>{sel.nome}</h3>
              <strong>{sel.preco ? fmt(sel.preco) : "ver preço"}</strong>
            </div>
          </div>
          <a href={sel.link} target="_blank" rel="sponsored nofollow noopener" className={s.comprar}>Comprar na Amazon</a>
        </div>
      )}
    </div>
  );
}

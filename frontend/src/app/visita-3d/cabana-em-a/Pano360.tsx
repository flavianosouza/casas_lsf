"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import s from "./visita.module.css";
import { PONTOS as PONTOS_CABANA, PRONTOS as PRONTOS_CABANA, type Ponto } from "./pontos";
import { BASE as BASE_CABANA, DIVISOES as DIV_CABANA, PLANTA_H as PH_CABANA, PLANTA_W as PW_CABANA } from "./dados";

/** Dados de uma casa para a vista 360° (a cabana é a casa por omissão; a T4 em U passa os seus). */
export type Casa360 = { pontos: Ponto[]; base: string; divisoes: { id: string; zona?: [number, number, number, number] }[]; plantaW: number; plantaH: number };
const CABANA: Casa360 = { pontos: PONTOS_CABANA, base: BASE_CABANA, divisoes: DIV_CABANA, plantaW: PW_CABANA, plantaH: PH_CABANA };

/**
 * Vista 360° (equirretangular) com pontos para andar.
 * As imagens foram geradas com a câmara nivelada no ponto (x, y, z) e o centro da imagem virado para `yaw`
 * (graus; 0 = norte, 180 = sul). Com isso calcula-se onde fica, na imagem, cada ponto vizinho.
 */

const RAD = Math.PI / 180;

// direção (no mundo da casa) -> coordenadas u, v da imagem do ponto p
function dirParaUV(p: Ponto, dx: number, dy: number, dz: number) {
  const yaw = p.yaw * RAD;
  const fwd = [-Math.sin(yaw), Math.cos(yaw)]; // centro da imagem
  const dir = [Math.cos(yaw), Math.sin(yaw)]; // lado direito da imagem
  const f = dx * fwd[0] + dy * fwd[1];
  const r = dx * dir[0] + dy * dir[1];
  const hz = Math.hypot(dx, dy);
  const u = 0.5 + Math.atan2(r, f) / (2 * Math.PI);
  const v = 0.5 - Math.atan2(dz, hz) / Math.PI;
  return { u: (u + 1) % 1, v };
}

// u, v da imagem -> ponto na esfera do three.js (geometria com scale(-1, 1, 1))
function uvParaVec(u: number, v: number, raio = 400) {
  const phi = u * 2 * Math.PI;
  const theta = v * Math.PI;
  return new THREE.Vector3(Math.cos(phi) * Math.sin(theta), Math.cos(theta), Math.sin(phi) * Math.sin(theta)).multiplyScalar(raio);
}

// vetor do mundo da casa (dx, dy, dz) -> referencial 3D do ponto p (o mesmo de uvParaVec)
function mundoParaRef(p: Ponto, dx: number, dy: number, dz: number) {
  const yaw = p.yaw * RAD;
  const f = dx * -Math.sin(yaw) + dy * Math.cos(yaw);
  const r = dx * Math.cos(yaw) + dy * Math.sin(yaw);
  return new THREE.Vector3(-f, dz, -r);
}
// direção horizontal no referencial de `a` -> longitude (graus) no referencial de `b`
function lonEntreRefs(a: Ponto, b: Ponto, lon: number) {
  const x = Math.cos(lon * RAD), z = Math.sin(lon * RAD);
  const ya = a.yaw * RAD, yb = b.yaw * RAD;
  const f = -x, r = -z;
  const wx = f * -Math.sin(ya) + r * Math.cos(ya), wy = f * Math.cos(ya) + r * Math.sin(ya);
  const fb = wx * -Math.sin(yb) + wy * Math.cos(yb), rb = wx * Math.cos(yb) + wy * Math.sin(yb);
  return Math.atan2(-rb, -fb) / RAD;
}
const menorArco = (de: number, para: number) => de + ((((para - de) % 360) + 540) % 360) - 180;

// malha do 360° com relevo: cada vértice vai para a distância real (mapa de profundidade do modelo 3D),
// o que permite andar com a câmara de um ponto ao outro em vez de saltar
function grelha(nu = 256, nv = 128) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const u = i / nu, v = j / nv, phi = u * 2 * Math.PI, th = v * Math.PI;
    pos.push(Math.cos(phi) * Math.sin(th), Math.cos(th), Math.sin(phi) * Math.sin(th)); uv.push(u, 1 - v);
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 40);
  return g;
}
const VERT = `uniform sampler2D prof; uniform float temProf; varying vec2 vUv;
void main(){ vUv = uv; float s = texture2D(prof, uv).r; float d = temProf > 0.5 ? clamp(30.0 * s * s, 0.45, 30.0) : 30.0;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position * d, 1.0); }`;
const FRAG = `uniform sampler2D mapa; uniform float opacidade; varying vec2 vUv;
void main(){ gl_FragColor = vec4(texture2D(mapa, vUv).rgb, opacidade); }`;
function material(transparente: boolean) {
  return new THREE.ShaderMaterial({
    uniforms: { mapa: { value: null }, prof: { value: null }, temProf: { value: 0 }, opacidade: { value: transparente ? 0 : 1 } },
    vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, transparent: transparente, depthTest: !transparente, depthWrite: !transparente,
  });
}
const carregaTx = (url: string, cor: boolean) => new Promise<THREE.Texture | null>((ok) => {
  new THREE.TextureLoader().load(url, (t) => {
    t.colorSpace = THREE.NoColorSpace;
    if (cor) t.anisotropy = 8; else { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; }
    ok(t);
  }, undefined, () => ok(null));
});
const profDe = (p: Ponto) => p.img.replace("/360/", "/360/prof/").replace(".webp", ".png");

type Props = { inicio: string; onFechar: () => void; onMudar?: (p: Ponto) => void; embutido?: boolean; casa?: Casa360 };
type Mundo = { r?: THREE.WebGLRenderer; cam?: THREE.PerspectiveCamera; mA?: THREE.ShaderMaterial; mB?: THREE.ShaderMaterial; meshB?: THREE.Mesh };

export default function Pano360({ inicio, onFechar, onMudar, embutido, casa }: Props) {
  const C = casa ?? CABANA;
  const PONTOS = C.pontos, BASE = C.base, DIVISOES = C.divisoes, PLANTA_W = C.plantaW, PLANTA_H = C.plantaH;
  const PRONTOS = casa ? new Set(casa.pontos.filter((q) => q.pronto).map((q) => q.id)) : PRONTOS_CABANA;
  const host = useRef<HTMLDivElement>(null);
  const marcas = useRef<Record<string, HTMLButtonElement | null>>({});
  const [atual, setAtual] = useState(inicio);
  const [aCarregar, setACarregar] = useState(true);
  const estado = useRef({ lon: 180, lat: 0, fov: 75, alvoFov: 75, arrasto: null as null | { x: number; y: number; lon: number; lat: number }, vel: 0, giro: false, giroBase: null as null | number,
    pos: new THREE.Vector3(), anim: null as null | (() => void), ocupado: false, auto: !!embutido });
  const mundo = useRef<Mundo>({});
  const p = PONTOS.find((x) => x.id === atual)!;

  // montar o three.js uma vez
  useEffect(() => {
    const el = host.current!;
    const r = new THREE.WebGLRenderer({ antialias: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(r.domElement);
    const cena = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(75, el.clientWidth / el.clientHeight, 0.05, 200);
    const g = grelha();
    const mA = material(false), mB = material(true);
    const meshA = new THREE.Mesh(g, mA); meshA.frustumCulled = false; cena.add(meshA);
    const meshB = new THREE.Mesh(g, mB); meshB.frustumCulled = false; meshB.renderOrder = 1; meshB.visible = false; meshB.matrixAutoUpdate = false; cena.add(meshB);
    mundo.current = { r, cam, mA, mB, meshB };

    let raf = 0;
    const alvo = new THREE.Vector3();
    const v = new THREE.Vector3();
    const tick = () => {
      const e = estado.current;
      if (e.anim) e.anim();
      else if (!e.arrasto && Math.abs(e.vel) > 0.01) { e.lon += e.vel; e.vel *= 0.92; }
      else if (e.auto && !e.arrasto) e.lon += 0.035;                       // na página de vendas roda devagar até alguém tocar
      e.lat = Math.max(-85, Math.min(85, e.lat));
      e.fov += (e.alvoFov - e.fov) * 0.15;
      cam.fov = e.fov;
      cam.updateProjectionMatrix();
      const phi = (90 - e.lat) * RAD, th = e.lon * RAD;
      cam.position.copy(e.pos);
      alvo.set(Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th)).add(e.pos);
      cam.lookAt(alvo);
      r.render(cena, cam);
      // posicionar as marcas dos pontos vizinhos
      const w = el.clientWidth, h = el.clientHeight;
      for (const b of Object.values(marcas.current)) {
        if (!b) continue;
        const pos = (b.dataset.u && b.dataset.v) ? uvParaVec(+b.dataset.u, +b.dataset.v, 20) : null;
        if (!pos) continue;
        v.copy(pos).project(cam);
        const vis = !e.ocupado && v.z < 1 && Math.abs(v.x) < 1.2 && Math.abs(v.y) < 1.2;
        b.style.opacity = vis ? "1" : "0";
        b.style.pointerEvents = vis ? "auto" : "none";
        b.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // na página de vendas o horizonte sobe um pouco, para se ver mais casa e menos chão
    const janela = () => { const w = el.clientWidth, h = el.clientHeight; if (embutido) cam.setViewOffset(w, h * 1.08, 0, h * 0.08, w, h); };
    janela();
    if (embutido && el.clientWidth < el.clientHeight) { estado.current.fov = estado.current.alvoFov = 104; }   // ao alto, abre o ângulo para caber a casa
    const ro = new ResizeObserver(() => { r.setSize(el.clientWidth, el.clientHeight); cam.aspect = el.clientWidth / el.clientHeight; janela(); cam.updateProjectionMatrix(); });
    ro.observe(el);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); r.dispose(); g.dispose(); mA.dispose(); mB.dispose(); el.removeChild(r.domElement); };
  }, []);

  // primeira imagem
  useEffect(() => {
    let cancel = false;
    const p0 = PONTOS.find((x) => x.id === inicio)!;
    Promise.all([carregaTx(p0.img, true), carregaTx(profDe(p0), false)]).then(([cor, prof]) => {
      const m = mundo.current;
      if (cancel || !m.mA || !cor) return;
      m.mA.uniforms.mapa.value = cor; m.mA.uniforms.prof.value = prof; m.mA.uniforms.temProf.value = prof ? 1 : 0;
      estado.current.lon = p0.olhar ?? 180; estado.current.lat = p0.olharLat ?? 0; // olhar para o melhor ângulo
      setACarregar(false);
    });
    return () => { cancel = true; };
  }, [inicio]);
  useEffect(() => { onMudar?.(p); }, [p, onMudar]);

  // arrastar, rodar a roda, beliscar
  useEffect(() => {
    const el = host.current!;
    const e = estado.current;
    let pinca = 0;
    const down = (ev: PointerEvent) => { e.auto = false; e.arrasto = { x: ev.clientX, y: ev.clientY, lon: e.lon, lat: e.lat }; e.vel = 0; el.setPointerCapture(ev.pointerId); };
    const move = (ev: PointerEvent) => {
      if (!e.arrasto || pinca) return;
      const k = e.fov / el.clientHeight;
      const nl = e.arrasto.lon - (ev.clientX - e.arrasto.x) * k;
      e.vel = nl - e.lon;
      e.lon = nl;
      e.lat = e.arrasto.lat + (ev.clientY - e.arrasto.y) * k;
    };
    const up = () => { e.arrasto = null; };
    const roda = (ev: WheelEvent) => { ev.preventDefault(); e.alvoFov = Math.max(35, Math.min(95, e.alvoFov + ev.deltaY * 0.05)); };
    const ts = (ev: TouchEvent) => { if (ev.touches.length === 2) pinca = Math.hypot(ev.touches[0].clientX - ev.touches[1].clientX, ev.touches[0].clientY - ev.touches[1].clientY); };
    const tm = (ev: TouchEvent) => {
      if (ev.touches.length !== 2 || !pinca) return;
      const d = Math.hypot(ev.touches[0].clientX - ev.touches[1].clientX, ev.touches[0].clientY - ev.touches[1].clientY);
      e.alvoFov = Math.max(35, Math.min(95, e.alvoFov * (pinca / d)));
      pinca = d;
    };
    const te = (ev: TouchEvent) => { if (ev.touches.length < 2) pinca = 0; };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", roda, { passive: false });
    el.addEventListener("touchstart", ts, { passive: true });
    el.addEventListener("touchmove", tm, { passive: true });
    el.addEventListener("touchend", te);
    return () => {
      el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up);
      el.removeEventListener("wheel", roda); el.removeEventListener("touchstart", ts);
      el.removeEventListener("touchmove", tm); el.removeEventListener("touchend", te);
    };
  }, []);

  // olhar à volta rodando o telemóvel
  const [giro, setGiro] = useState(false);
  useEffect(() => {
    if (!giro) return;
    const e = estado.current;
    e.giroBase = null;
    const f = (ev: DeviceOrientationEvent) => {
      if (ev.alpha == null || ev.beta == null) return;
      if (e.giroBase == null) e.giroBase = ev.alpha + e.lon;
      e.lon = e.giroBase - ev.alpha;
      e.lat = Math.max(-85, Math.min(85, ev.beta - 90));
    };
    window.addEventListener("deviceorientation", f);
    return () => window.removeEventListener("deviceorientation", f);
  }, [giro]);
  const ligarGiro = async () => {
    const D = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    if (giro) { setGiro(false); return; }
    if (typeof D.requestPermission === "function") {
      try { if ((await D.requestPermission()) !== "granted") return; } catch { return; }
    }
    setGiro(true);
  };

  // andar até outro ponto: a câmara desloca-se dentro do 360° com relevo enquanto o ponto seguinte aparece
  const ir = async (id: string) => {
    const e = estado.current, m = mundo.current;
    if (e.ocupado || !m.mA || !m.mB || !m.meshB) return;
    const q = PONTOS.find((x) => x.id === id)!;
    e.ocupado = true; e.vel = 0; e.auto = false;
    const [cor, prof] = await Promise.all([carregaTx(q.img, true), carregaTx(profDe(q), false)]);
    if (!cor) { e.ocupado = false; return; }
    const T = mundoParaRef(p, q.x - p.x, q.y - p.y, q.z - p.z);          // onde fica o ponto seguinte, visto daqui
    const yq = q.yaw * RAD;
    const ex = mundoParaRef(p, Math.sin(yq), -Math.cos(yq), 0);            // eixo X do ponto seguinte neste referencial
    const ez = mundoParaRef(p, -Math.cos(yq), -Math.sin(yq), 0);           // eixo Z
    m.meshB.matrix.makeBasis(ex, new THREE.Vector3(0, 1, 0), ez).setPosition(T);
    m.mB.uniforms.mapa.value = cor; m.mB.uniforms.prof.value = prof; m.mB.uniforms.temProf.value = prof ? 1 : 0; m.mB.uniforms.opacidade.value = 0;
    m.meshB.visible = true;
    const dist = T.length(), dur = Math.max(1100, Math.min(2200, 700 + dist * 260));
    const lon0 = e.lon, lat0 = e.lat;
    const lonV = menorArco(lon0, Math.atan2(T.z, T.x) / RAD);              // virar para onde se anda
    const latV = Math.max(-25, Math.min(25, Math.atan2(T.y, Math.hypot(T.x, T.z)) / RAD * 0.6));
    const lonFim = menorArco(lonV, lonEntreRefs(q, p, q.olhar ?? 180));      // e chegar a olhar para o melhor ângulo
    const latFim = q.olharLat ?? 0;
    const suave = (t: number) => t * t * (3 - 2 * t);
    let t0 = 0;
    e.anim = () => {
      const agora = Date.now();
      if (!t0) t0 = agora;
      const t = Math.min(1, (agora - t0) / dur), k = suave(t);
      e.pos.copy(T).multiplyScalar(k);
      const a = suave(Math.min(1, t / 0.45)), b = suave(Math.max(0, (t - 0.45) / 0.55));
      e.lon = lon0 + (lonV - lon0) * a + (lonFim - lonV) * b;
      e.lat = lat0 + (latV - lat0) * a + (latFim - latV) * b;
      m.mB!.uniforms.opacidade.value = suave(Math.max(0, Math.min(1, (t - 0.2) / 0.5)));
      if (t >= 1) {                                                        // chegou: o ponto seguinte passa a ser o atual
        const velho = [m.mA!.uniforms.mapa.value, m.mA!.uniforms.prof.value] as (THREE.Texture | null)[];
        m.mA!.uniforms.mapa.value = cor; m.mA!.uniforms.prof.value = prof; m.mA!.uniforms.temProf.value = prof ? 1 : 0;
        m.meshB!.visible = false; m.mB!.uniforms.mapa.value = null; m.mB!.uniforms.prof.value = null;
        velho.forEach((x) => x?.dispose());
        e.pos.set(0, 0, 0);
        e.lon = lonEntreRefs(p, q, e.lon);
        e.anim = null; e.ocupado = false;
        setAtual(id);
      }
    };
  };

  return (
    <div className={s.pano}>
      <div ref={host} className={s.panoTela} />
      {p.vizinhos.filter((id) => PRONTOS.has(id)).map((id) => {
        const q = PONTOS.find((x) => x.id === id)!;
        const { u, v } = dirParaUV(p, q.x - p.x, q.y - p.y, (q.z - 1.6) - p.z);
        return (
          <button
            key={`${p.id}-${id}`}
            ref={(b) => { marcas.current[id] = b; }}
            data-u={u}
            data-v={v}
            className={s.marca360}
            onClick={() => ir(id)}
            aria-label={`Ir para: ${q.nome}`}
          >
            <span className={s.anel} />
            <span className={s.rotulo}>{q.nome}</span>
          </button>
        );
      })}
{!embutido && (<>
      <div className={s.topo}>
        <button className={s.icone} onClick={onFechar} aria-label="Fechar a vista 360°">✕</button>
        <span className={s.titulo360}>{p.nome}</span>
        <button className={s.chip} onClick={ligarGiro} data-on={giro}>{giro ? "Rodar com o dedo" : "Rodar o telemóvel"}</button>
      </div>
      <button className={s.mini360} onClick={onFechar} aria-label="Voltar à planta">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${BASE}/planta.webp`} alt="" />
        {(() => {
          const z = DIVISOES.find((d) => d.id === p.divisao)?.zona;
          const piso1 = p.z > 3;
          if (piso1) return <span className={s.miniPiso}>Piso 1</span>;
          if (!z) return null;
          return <span className={s.miniZona} style={{ left: `${(z[0] / PLANTA_W) * 100}%`, top: `${(z[1] / PLANTA_H) * 100}%`, width: `${((z[2] - z[0]) / PLANTA_W) * 100}%`, height: `${((z[3] - z[1]) / PLANTA_H) * 100}%` }} />;
        })()}
        <span className={s.miniTxt}>Planta</span>
      </button>
            </>)}
      {aCarregar && <div className={s.carrega}>A carregar o 360°…</div>}
      {!embutido && <div className={s.dica360}>Arrasta para olhar à volta · toca nos pontos para andar</div>}
    </div>
  );
}

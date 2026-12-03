"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import s from "./visita.module.css";
import { PONTOS, PRONTOS, type Ponto } from "./pontos";
import { BASE, DIVISOES, PLANTA_H, PLANTA_W } from "./dados";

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

type Props = { inicio: string; onFechar: () => void; onMudar?: (p: Ponto) => void };

export default function Pano360({ inicio, onFechar, onMudar }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const marcas = useRef<Record<string, HTMLButtonElement | null>>({});
  const [atual, setAtual] = useState(inicio);
  const [aCarregar, setACarregar] = useState(true);
  const estado = useRef({ lon: 180, lat: 0, fov: 75, alvoFov: 75, arrasto: null as null | { x: number; y: number; lon: number; lat: number }, vel: 0, giro: false, giroBase: null as null | number });
  const mundo = useRef<{ r?: THREE.WebGLRenderer; cena?: THREE.Scene; cam?: THREE.PerspectiveCamera; mat?: THREE.MeshBasicMaterial; mat2?: THREE.MeshBasicMaterial; esf2?: THREE.Mesh }>({});
  const p = PONTOS.find((x) => x.id === atual)!;

  // montar o three.js uma vez
  useEffect(() => {
    const el = host.current!;
    const r = new THREE.WebGLRenderer({ antialias: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.setSize(el.clientWidth, el.clientHeight);
    r.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(r.domElement);
    const cena = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(75, el.clientWidth / el.clientHeight, 1, 1000);
    const g = new THREE.SphereGeometry(500, 96, 64);
    g.scale(-1, 1, 1);
    const mat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 1 });
    const mat2 = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
    cena.add(new THREE.Mesh(g, mat));
    const esf2 = new THREE.Mesh(g, mat2);
    esf2.renderOrder = 1;
    cena.add(esf2);
    mundo.current = { r, cena, cam, mat, mat2, esf2 };

    let raf = 0;
    const alvo = new THREE.Vector3();
    const v = new THREE.Vector3();
    const tick = () => {
      const e = estado.current;
      if (!e.arrasto && Math.abs(e.vel) > 0.01) { e.lon += e.vel; e.vel *= 0.92; }
      e.lat = Math.max(-85, Math.min(85, e.lat));
      e.fov += (e.alvoFov - e.fov) * 0.15;
      cam.fov = e.fov;
      cam.updateProjectionMatrix();
      const phi = (90 - e.lat) * RAD, th = e.lon * RAD;
      alvo.set(Math.sin(phi) * Math.cos(th), Math.cos(phi), Math.sin(phi) * Math.sin(th));
      cam.lookAt(alvo);
      r.render(cena, cam);
      // posicionar as marcas dos pontos vizinhos
      const w = el.clientWidth, h = el.clientHeight;
      for (const [id, b] of Object.entries(marcas.current)) {
        if (!b) continue;
        const pos = (b.dataset.u && b.dataset.v) ? uvParaVec(+b.dataset.u, +b.dataset.v) : null;
        if (!pos) continue;
        v.copy(pos).project(cam);
        const vis = v.z < 1 && Math.abs(v.x) < 1.2 && Math.abs(v.y) < 1.2;
        b.style.opacity = vis ? "1" : "0";
        b.style.pointerEvents = vis ? "auto" : "none";
        b.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px) translate(-50%, -50%)`;
        void id;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    const ro = new ResizeObserver(() => { r.setSize(el.clientWidth, el.clientHeight); cam.aspect = el.clientWidth / el.clientHeight; cam.updateProjectionMatrix(); });
    ro.observe(el);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); r.dispose(); g.dispose(); mat.dispose(); mat2.dispose(); el.removeChild(r.domElement); };
  }, []);

  // carregar a imagem do ponto atual (com transição)
  useEffect(() => {
    const m = mundo.current;
    if (!m.mat || !m.mat2) return;
    let cancel = false;
    new THREE.TextureLoader().load(p.img, (tx) => {
      if (cancel) return;
      tx.colorSpace = THREE.SRGBColorSpace;
      tx.anisotropy = 8;
      const primeira = !m.mat!.map;
      if (primeira) {
        m.mat!.map = tx; m.mat!.needsUpdate = true;
        estado.current.lon = p.olhar ?? 180; estado.current.lat = p.olharLat ?? 0; // olhar para o melhor ângulo
        setACarregar(false);
        return;
      }
      m.mat2!.map = tx; m.mat2!.needsUpdate = true; m.mat2!.opacity = 0;
      const t0 = performance.now();
      const fade = () => {
        const k = Math.min(1, (performance.now() - t0) / 650);
        m.mat2!.opacity = k;
        estado.current.alvoFov = 75;
        if (k < 1) requestAnimationFrame(fade);
        else { const velho = m.mat!.map; m.mat!.map = tx; m.mat!.needsUpdate = true; m.mat2!.opacity = 0; m.mat2!.map = null; velho?.dispose(); setACarregar(false); }
      };
      fade();
    });
    onMudar?.(p);
    return () => { cancel = true; };
  }, [p, onMudar]);

  // arrastar, rodar a roda, beliscar
  useEffect(() => {
    const el = host.current!;
    const e = estado.current;
    let pinca = 0;
    const down = (ev: PointerEvent) => { e.arrasto = { x: ev.clientX, y: ev.clientY, lon: e.lon, lat: e.lat }; e.vel = 0; el.setPointerCapture(ev.pointerId); };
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

  const ir = (id: string) => {
    const q = PONTOS.find((x) => x.id === id)!;
    // ao chegar, continuar a olhar na direção em que se andou
    // ao chegar, olhar para o melhor ângulo do ponto (ou, sem ele, na direção em que se andou)
    const { u } = dirParaUV(q, q.x - p.x, q.y - p.y, 0);
    estado.current.alvoFov = 55;
    estado.current.vel = 0;
    estado.current.lon = q.olhar ?? u * 360;
    estado.current.lat = q.olharLat ?? 0;
    setACarregar(true);
    setAtual(id);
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
      {aCarregar && <div className={s.carrega}>A carregar o 360°…</div>}
      <div className={s.dica360}>Arrasta para olhar à volta · toca nos pontos para andar</div>
    </div>
  );
}

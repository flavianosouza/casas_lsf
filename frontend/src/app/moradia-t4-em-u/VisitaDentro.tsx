"use client";

import { useEffect, useRef, useState } from "react";
import s from "./t3.module.css";

/**
 * Visita guiada dentro da página: mostra a capa e só carrega a visita quando a pessoa toca.
 * No PC abre no próprio sítio (16:9); no telemóvel abre em ecrã inteiro, para o dedo não ficar preso entre a visita e a página.
 */
export default function VisitaDentro({ wa }: { wa: string }) {
  const [aberta, setAberta] = useState(false);
  // vídeo do drone que arranca sozinho na capa (sem som, em repetição); o ficheiro é escolhido conforme o ecrã
  const drone = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = drone.current;
    if (!v || aberta) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // quem pediu menos movimento fica com a imagem
    v.muted = true;
    v.src = window.matchMedia("(max-width: 760px)").matches ? "/visita-t4/drone_v.mp4" : "/visita-t4/drone_h.mp4";
    v.play().catch(() => { /* se o telemóvel recusar, fica a imagem */ });
  }, [aberta]);

  useEffect(() => {
    if (!aberta) return;
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") setAberta(false); };
    window.addEventListener("keydown", tecla);
    const tel = window.matchMedia("(max-width: 760px)").matches;
    const antes = document.body.style.overflow;
    if (tel) document.body.style.overflow = "hidden";
    document.body.dataset.visita = "1"; // esconde o botão fixo do WhatsApp enquanto a visita está aberta
    return () => {
      window.removeEventListener("keydown", tecla);
      document.body.style.overflow = antes;
      delete document.body.dataset.visita;
    };
  }, [aberta]);

  if (!aberta) {
    return (
      <button type="button" className={s.dentroCapa} onClick={() => setAberta(true)} aria-label="Entrar na casa: abrir a visita guiada">
        <picture>
          <source media="(max-width: 760px)" srcSet="/moradia-t4-em-u/visita-capa-tel.webp" />
          <img src="/moradia-t4-em-u/visita-capa-pc.webp" alt="Moradia T4 em U vista de drone, à noite, sem telhado" loading="lazy" />
        </picture>
        <video ref={drone} autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
        <span className={s.dentroEntrar}><i aria-hidden="true" />Entrar na casa</span>
        <small>Visita guiada · de dia e de noite · sem instalar nada</small>
      </button>
    );
  }

  return (
    <div className={s.dentroJanela}>
      <div className={s.dentroBarra}>
        <button type="button" onClick={() => setAberta(false)}>← Voltar à página</button>
        <a href={wa}>Quero esta casa</a>
      </div>
      <iframe
        src="/visita-t4/"
        title="Visita guiada à moradia T4 em U"
        allow="fullscreen; autoplay; accelerometer; gyroscope"
        allowFullScreen
        onLoad={(e) => {
          // dentro da página, o botão da visita que volta à página de venda não faz sentido (abria a página dentro da janela)
          try {
            const d = e.currentTarget.contentDocument;
            if (d) { const st = d.createElement("style"); st.textContent = "#voltar{display:none!important}"; d.head.appendChild(st); }
          } catch { /* sem acesso: fica como está */ }
        }}
      />
    </div>
  );
}

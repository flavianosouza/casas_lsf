"use client";

import { useEffect, useState } from "react";
import s from "./t3.module.css";

/**
 * Visita 360° dentro da página: mostra a capa e só carrega a visita quando a pessoa toca.
 * No PC abre no próprio sítio (16:9); no telemóvel abre em ecrã inteiro, para o dedo não ficar preso entre a visita e a página.
 */
export default function VisitaDentro({ wa }: { wa: string }) {
  const [aberta, setAberta] = useState(false);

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
      <button type="button" className={s.dentroCapa} onClick={() => setAberta(true)} aria-label="Entrar na casa: abrir a visita 360°">
        <picture>
          <source media="(max-width: 760px)" srcSet="/casa-serra/visita-capa-tel.webp" />
          <img src="/casa-serra/visita-capa-pc.webp" alt="Sala da Casa Serra, com a ilha da cozinha e o vidro para o pátio com piscina" loading="eager" />
        </picture>
        <span className={s.dentroEntrar}><i aria-hidden="true" />Entrar na casa</span>
        <small>Visita 360° · olha à volta em cada divisão · sem instalar nada</small>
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
        src="/visita-serra/"
        title="Visita 360° à Casa Serra"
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

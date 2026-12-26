"use client";
import { useEffect, useRef } from "react";
import c from "./casao.module.css";

// A mesma condição do CSS que prende a secção. Sem JavaScript, ou num ecrã muito baixo, os quatro pontos ficam em lista.
const PRESA = "(scripting: enabled) and (min-height: 540px)";

/** Prende a volta à casa: amanhece uma vez e, com o deslizar do dedo, acende uma zona de cada vez. */
export default function Volta({ children, rotulo }: { children: React.ReactNode; rotulo: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const s = ref.current;
    if (!s) return;
    const barras = [...s.querySelectorAll<HTMLElement>("[data-barra]")];
    const linha = s.querySelector<SVGRectElement>("[data-linha]");
    const palco = s.querySelector<HTMLElement>("[data-palco]");
    const dia = s.querySelector<HTMLImageElement>("[data-dia]");
    const presa = window.matchMedia(PRESA);
    let pedido = 0, perto = false;

    const desenha = () => {
      pedido = 0;
      if (!presa.matches) { delete s.dataset.zona; return; }
      const r = s.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      const zona = String(Math.min(3, Math.floor(p * 4)));
      if (s.dataset.zona !== zona) s.dataset.zona = zona;
      barras.forEach((b, i) => { b.style.transform = `scaleX(${Math.min(1, Math.max(0, p * 4 - i)).toFixed(3)})`; });
      if (linha) linha.style.strokeDashoffset = (1 - p).toFixed(3);
    };
    const pede = () => { if (perto && !pedido) pedido = requestAnimationFrame(desenha); };

    // A imagem de dia está recortada a zero até amanhecer, e o navegador não a pediria sozinho. Pede-se um ecrã antes.
    const vemAi = new IntersectionObserver(([e]) => { if (e.isIntersecting && dia) { dia.loading = "eager"; vemAi.disconnect(); } }, { rootMargin: "100% 0px" });
    vemAi.observe(s);
    // Só trabalha com a secção por perto.
    const vePerto = new IntersectionObserver(([e]) => { perto = e.isIntersecting; pede(); }, { rootMargin: "20% 0px" });
    vePerto.observe(s);
    // Amanhece quando meia casa está à vista, e só depois de a imagem de dia estar pronta.
    const amanhece = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      amanhece.disconnect();
      const acende = () => { s.dataset.dia = ""; };
      if (dia) dia.decode().then(acende, acende); else acende();
    }, { threshold: 0.5 });
    if (palco) amanhece.observe(palco);

    window.addEventListener("scroll", pede, { passive: true });
    window.addEventListener("resize", pede);
    return () => { vemAi.disconnect(); vePerto.disconnect(); amanhece.disconnect(); window.removeEventListener("scroll", pede); window.removeEventListener("resize", pede); if (pedido) cancelAnimationFrame(pedido); };
  }, []);

  return <section ref={ref} className={c.volta} aria-label={rotulo}>{children}</section>;
}

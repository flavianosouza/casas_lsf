"use client";
import { useRef, useState } from "react";
import c from "./casao.module.css";

/** Abre a planta em ecrã inteiro. Sem JavaScript, a ligação abre a mesma imagem. */
export default function Ampliar({ src, alt, w, h, children }: { src: string; alt: string; w: number; h: number; children: React.ReactNode }) {
  const caixa = useRef<HTMLDialogElement>(null);
  const [aberta, setAberta] = useState(false);
  const [grande, setGrande] = useState(false);

  function abre(e: React.MouseEvent) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !caixa.current?.showModal) return;
    e.preventDefault();
    setAberta(true); setGrande(false);
    caixa.current.showModal();
  }
  // Aumenta à volta do sítio tocado; tocar outra vez volta a mostrar a planta inteira.
  function muda(e: React.MouseEvent<HTMLButtonElement>) {
    const r = e.currentTarget.getBoundingClientRect(), d = caixa.current!;
    const x = e.detail ? (e.clientX - r.left) / r.width : 0.5, y = e.detail ? (e.clientY - r.top) / r.height : 0.5;
    const vai = !grande;
    setGrande(vai);
    if (vai) requestAnimationFrame(() => requestAnimationFrame(() => d.scrollTo(w * x - d.clientWidth / 2, h * y - d.clientHeight / 2)));
  }

  return (
    <>
      <a href={src} className={c.abrir} onClick={abre}>{children}</a>
      <dialog ref={caixa} className={c.inteira} aria-label={alt} onClose={() => setAberta(false)}>
        <button type="button" className={c.fechar} aria-label="Fechar" onClick={() => caixa.current?.close()}>
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
        </button>
        <button type="button" className={c.lupa} data-grande={grande || undefined} aria-pressed={grande} onClick={muda}>
          {/* eslint-disable-next-line @next/next/no-img-element -- tamanho original, só quando se abre */}
          {aberta && <img src={src} alt={alt} width={w} height={h} />}
          {!grande && <span>Toca para ampliar</span>}
        </button>
      </dialog>
    </>
  );
}

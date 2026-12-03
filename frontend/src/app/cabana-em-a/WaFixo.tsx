"use client";

import { useEffect, useState } from "react";
import s from "./cabana.module.css";

/** Botão de WhatsApp fixo: só aparece depois de passar o cabeçalho, para não tapar os botões do preço. */
export default function WaFixo({ href }: { href: string }) {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const f = () => setVer(window.scrollY > window.innerHeight * 0.9);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <a href={href} className={s.waFixo} data-ver={ver} aria-label="Falar no WhatsApp sobre a cabana">
      WhatsApp
    </a>
  );
}

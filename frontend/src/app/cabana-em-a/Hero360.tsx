"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import type { Ponto } from "../visita-3d/cabana-em-a/pontos";
import s from "./cabana.module.css";

const Pano360 = dynamic(() => import("../visita-3d/cabana-em-a/Pano360"), { ssr: false });
const nada = () => {};

/** Visita 360° no cabeçalho: abre em frente à casa e deixa andar lá dentro. */
export default function Hero360() {
  const [nome, setNome] = useState("Em frente à casa");
  const mudar = useCallback((p: Ponto) => setNome(p.nome), []);
  return (
    <div className={s.h360}>
      <Pano360 inicio="fora_frente" embutido onFechar={nada} onMudar={mudar} />
      <div className={s.h360Topo}>
        <span className={s.h360Onde}><i />{nome}</span>
        <span className={s.h360Dica}>Arrasta para olhar · toca nos círculos para andar</span>
      </div>
    </div>
  );
}

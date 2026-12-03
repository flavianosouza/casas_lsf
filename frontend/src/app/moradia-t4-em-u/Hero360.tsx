"use client";

import dynamic from "next/dynamic";
import { useCallback, useState } from "react";
import type { Ponto } from "../visita-3d/cabana-em-a/pontos";
import { CASA_T4U } from "./pontos360";
import s from "./t3.module.css";

const Pano360 = dynamic(() => import("../visita-3d/cabana-em-a/Pano360"), { ssr: false });
const nada = () => {};

/** Visita 360° no cabeçalho: abre no pátio com a piscina e deixa andar pela casa toda. */
export default function Hero360() {
  const [nome, setNome] = useState("Pátio com piscina");
  const mudar = useCallback((p: Ponto) => setNome(p.nome), []);
  return (
    <div className={s.h360}>
      <Pano360 inicio="patio_piscina" embutido casa={CASA_T4U} onFechar={nada} onMudar={mudar} />
      <div className={s.h360Topo}>
        <span className={s.h360Onde}><i />{nome}</span>
        <span className={s.h360Dica}>Arrasta para olhar · toca nos círculos para andar</span>
      </div>
    </div>
  );
}

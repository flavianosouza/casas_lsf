import c from "./casao.module.css";

// Desenhos à escala, em metros, tirados da planta 23: casa de 12 × 14 m, pátio de 8 × 4,3 m. A rua fica em baixo.
// No Brasil a casa está espelhada.
const espelho = (br: boolean) => (br ? "translate(12 0) scale(-1 1)" : undefined);
const PATIO = { x: 2.08, y: 5.42, width: 8.07, height: 4.32 };
const PISCINA = { x: 3.98, y: 6.6, width: 4.28, height: 1.98 };

function Contorno({ patio = true }: { patio?: boolean }) {
  return (
    <>
      <rect x={0.14} y={0.14} width={11.72} height={13.72} />
      {patio && <rect {...PATIO} />}
    </>
  );
}

const nome = (v: number) => String(v).replace(".", ",");

/** A casa dentro do lote. PT e BR usam a mesma escala, para se compararem. */
export function Lote({ br }: { br: boolean }) {
  const lado = br ? 1.5 : 3, frente = 12 + 2 * lado;
  const cotas: [string, number, number, number, number][] = [
    ["6 m", frente / 2, 0, frente / 2, 6], ["5 m", frente / 2, 20, frente / 2, 25],
    [`${nome(lado)} m`, 0, 21.6, lado, 21.6], [`${nome(lado)} m`, lado + 12, 21.6, frente, 21.6],
  ];
  return (
    <svg className={c.lote} viewBox={`${(frente - 22.6) / 2 - 0.9} -2.4 22.6 30.6`} role="img"
      aria-label={`A casa de 12 por 14 metros no lote de ${frente} por 25 metros, com ${nome(lado)} metros de cada lado, 5 metros à frente e 6 metros atrás. A rua fica a ${br ? "sul" : "norte"}.`}>
      <rect className={c.terreno} x={0} y={0} width={frente} height={25} />
      <g transform={`translate(${lado} 6)`}>
        <g transform={espelho(br)}>
          <path className={c.casa} fillRule="evenodd" d={`M0 0H12V14H0Z M${PATIO.x} ${PATIO.y}V${PATIO.y + PATIO.height}H${PATIO.x + PATIO.width}V${PATIO.y}Z`} />
          <rect className={c.agua} {...PISCINA} rx={0.2} />
        </g>
      </g>
      {cotas.map(([t, x1, y1, x2, y2], i) => {
        const h = y1 === y2, m = [(x1 + x2) / 2, (y1 + y2) / 2];
        return (
          <g key={i}>
            <path className={c.cota} d={h ? `M${x1} ${y1 - 0.4}v.8M${x1} ${y1}H${x2}M${x2} ${y1 - 0.4}v.8` : `M${x1 - 0.4} ${y1}h.8M${x1} ${y1}V${y2}M${x1 - 0.4} ${y2}h.8`} />
            {h ? <text x={x1 ? x1 - 0.45 : x2 + 0.45} y={y1 + 0.32} textAnchor={x1 ? "end" : "start"}>{t}</text> : <text x={x1 + 0.6} y={m[1] + 0.35}>{t}</text>}
          </g>
        );
      })}
      <path className={c.cota} d={`M${lado} 20V22M${lado + 12} 20V22`} />
      <text x={frente / 2} y={-0.8} textAnchor="middle">{br ? "Norte" : "Sul"}</text>
      <path className={c.rua} d={`M-1.2 26H${frente + 1.2}`} />
      <text x={frente / 2} y={27.5} textAnchor="middle">{br ? "Sul · Rua" : "Norte · Rua"}</text>
      <text transform={`translate(-.75 12.5) rotate(-90)`} textAnchor="middle">25 m</text>
      <text x={1.2} y={24.3}>{frente} m</text>
      <path className={c.cota} d={`M0 24.6V25.4M0 25H${frente}M${frente} 24.6v.8`} />
    </svg>
  );
}

/** Um contorno por contra. É só ilustração: o texto ao lado diz tudo. */
export function Sinal({ tipo, br }: { tipo: "sombra" | "corredor" | "piscina" | "vizinho"; br: boolean }) {
  return (
    <svg className={c.sinal} viewBox="-.3 -.3 12.6 14.6" aria-hidden="true">
      <g transform={espelho(br)}>
        {tipo === "sombra" && !br && <rect className={c.cheio} {...PATIO} />}
        {tipo === "sombra" && br && <><rect className={c.talvez} {...PATIO} /><path className={c.risca} d="M3.2 9.4L6.6 5.8M5.2 9.4L8.6 5.8M7.2 9.4L9.8 6.65M2.4 8.2L4.65 5.8" /></>}
        {tipo === "corredor" && <path className={c.cheio} d="M1.96 4.05H11.76V13.78H9.82V9.98H10.39V5.2H1.96Z" />}
        <g className={c.contorno}><Contorno patio={!(tipo === "sombra" && br)} /></g>
        {tipo === "piscina" && <rect className={c.talvez} {...PISCINA} rx={0.2} />}
        {tipo === "vizinho" && <><path className={c.vista} d="M10 -1.9L6.1 7.6" /><circle className={c.cheio} cx={10} cy={-1.9} r={0.8} /></>}
      </g>
    </svg>
  );
}

// Zonas acesas na volta, em píxeis do recorte de 679 × 770.
const q = (x0: number, y0: number, x1: number, y1: number) => `M${x0} ${y0}V${y1}H${x1}V${y0}Z`;
const ZONAS = [
  q(154, 298, 540, 522),
  q(220, 518, 510, 698),
  q(84, 82, 240, 256) + q(240, 82, 376, 256) + q(462, 82, 596, 256),
];
// Os lados: as duas paredes e uma faixa de 0,6 m ao lado, da altura da casa, que se desfaz no escuro.
const LADOS: [parede: number, faixa: number, sentido: string][] = [[72, 44, "e"], [592, 608, "d"]];
export function Zonas() {
  return (
    <svg className={c.zonas} viewBox="0 0 679 770" aria-hidden="true">
      <defs>
        <linearGradient id="lado-e"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient>
        <linearGradient id="lado-d"><stop offset="0" stopColor="#000" /><stop offset="1" stopColor="#fff" /></linearGradient>
        <linearGradient id="ponta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset=".08" stopColor="#fff" stopOpacity="0" /><stop offset=".92" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient>
        <mask id="lados" maskUnits="userSpaceOnUse" x="0" y="0" width="679" height="770">
          <rect width="679" height="770" fill="#fff" />
          {LADOS.map(([parede, faixa, s]) => (
            <g key={s}>
              <rect x={parede} y={72} width={15} height={626} fill="#000" />
              <rect x={faixa} y={72} width={28} height={626} fill={`url(#lado-${s})`} />
              <rect x={faixa} y={72} width={28} height={626} fill="url(#ponta)" />
            </g>
          ))}
        </mask>
      </defs>
      {ZONAS.map((z, i) => <path key={i} data-z={i} fillRule="evenodd" d={`M0 0H679V770H0Z${z}`} />)}
      <path data-z={3} d="M0 0H679V770H0Z" mask="url(#lados)" />
      <rect data-linha="" pathLength={1} x={167} y={309} width={363} height={202} rx={3} />
    </svg>
  );
}

// Nomes e áreas iguais aos da planta de cada país, na posição da planta (em % da casa).
type Etq = [texto: string, area: string, x: number, y: number, vertical?: boolean];
const PT: Etq[] = [
  ["Suíte", "12,6 m²", 21.4, 23.4], ["Quarto 2", "10,9 m²", 40, 21.6], ["Casa de\nbanho", "6,8 m²", 64.7, 21.6], ["Quarto 3", "10,9 m²", 82, 21.6],
  ["Galeria", "", 50.9, 33.1], ["WC da suíte\n", "4,5 m²", 9.6, 39.2, true], ["Lavandaria\n", "4,5 m²", 9.6, 60.6, true], ["Galeria da entrada", "", 92.4, 53.6, true],
  ["Piscina", "", 51, 54.2], ["Cozinha", "11,1 m²", 18, 83.4], ["Jantar", "10,5 m²", 39.3, 76.6], ["Sala", "13,3 m²", 66.6, 76.6], ["Hall", "7,2 m²", 90.2, 80.1],
];
const BR: Etq[] = [
  ["Quarto 3", "10,9 m²", 18, 21.6], ["Banheiro", "6,8 m²", 35.5, 21.6], ["Quarto 2", "10,9 m²", 60, 21.6], ["Suíte", "12,6 m²", 78.7, 23.4],
  ["Galeria", "", 49.2, 33.1], ["Banheiro da\nsuíte", "4,5 m²", 90.4, 39.2, true], ["Lavanderia\n", "4,5 m²", 90.4, 60.6, true], ["Galeria da entrada", "", 7.6, 53.6, true],
  ["Piscina", "", 48.9, 54.2], ["Sala", "13,3 m²", 33.2, 76.6], ["Jantar", "10,5 m²", 60.8, 76.6], ["Cozinha", "11,1 m²", 82, 83.4], ["Hall", "7,2 m²", 9.8, 80.1],
];
export function Etiquetas({ br }: { br: boolean }) {
  return (br ? BR : PT).map(([t, a, x, y, v]) => (
    <span key={t} className={v ? `${c.etq} ${c.etqV}` : c.etq} style={{ left: `${x}%`, top: `${y}%` }}><b>{t}</b>{a && <> <i>{a}</i></>}</span>
  ));
}

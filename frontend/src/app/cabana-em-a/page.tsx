import type { Metadata } from "next";
import Image from "next/image";
import s from "./cabana.module.css";
import Reveal from "./Reveal";
import Hero360 from "./Hero360";
import {
  CAPITULOS, TOTAL_CASA, PROJETO, IVA, VALOR_GLOBAL,
  MARCOS, TAREFAS, SEMANAS, curvaS, eur, INCLUI, NAO_INCLUI, DIVISOES,
} from "./dados";

const URL = "https://casaslsf.com/cabana-em-a";
const V = "/visita-3d/cabana-em-a";
const WA = (msg: string) => `https://wa.me/351930423456?text=${encodeURIComponent(msg)}`;
const MSG = "Olá! Vi a cabana em A no Instagram e quero saber mais para o meu terreno.";

export const metadata: Metadata = {
  title: "Cabana em A em LSF (T2) — visita 360°, planta, orçamento e prazos",
  description:
    "A cabana em A do @obras_net: entra na visita 360° e anda lá dentro, vê a planta com medidas, o orçamento detalhado por capítulos, os marcos de pagamento e o cronograma da obra. Projeto e licenciamento incluídos.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Cabana em A em LSF — visita 360° e orçamento completos",
    description: "Anda dentro da cabana, vê a planta, o orçamento detalhado e os marcos de pagamento. Construção em aço leve pela OBRASNET.",
    url: URL,
    images: [`${V}/og.jpg`],
    type: "website",
  },
};

const pct = (v: number) => (v / TOTAL_CASA) * 100;

function Gantt() {
  const W = 900, rowH = 34, left = 210, top = 30;
  const H = top + TAREFAS.length * rowH + 20;
  const wx = (w: number) => left + ((w - 1) / SEMANAS) * (W - left - 70);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={s.svg} role="img" aria-label="Cronograma da obra em 18 semanas">
      {[1, 4, 7, 10, 13, 16, 19].map((w) => (
        <g key={w}>
          <line x1={wx(w)} x2={wx(w)} y1={top - 8} y2={H - 14} className={s.grid} />
          <text x={wx(w)} y={top - 14} className={s.axis} textAnchor="middle">{w === 1 ? "S1" : `S${w - 1}`}</text>
        </g>
      ))}
      {TAREFAS.map((t, i) => {
        const y = top + i * rowH;
        const x1 = wx(t.ini), x2 = wx(t.fim + 1);
        return (
          <g key={t.nome} className={s.bar} style={{ animationDelay: `${i * 80}ms` }}>
            <text x={left - 12} y={y + 21} textAnchor="end" className={s.label}>{t.nome}</text>
            <rect x={x1} y={y + 6} width={x2 - x1} height={rowH - 12} rx={8} fill={t.cor} opacity={0.9} />
            <text x={x2 + 6} y={y + 21} className={s.axis}>{t.fim - t.ini + 1} sem.</text>
          </g>
        );
      })}
    </svg>
  );
}

function CurvaS() {
  const pts = curvaS();
  const W = 860, H = 340, L = 50, B = 40, T = 20, R = 20;
  const x = (w: number) => L + (w / SEMANAS) * (W - L - R);
  const y = (p: number) => T + (1 - p / 100) * (H - T - B);
  const d = pts.map((p, w) => `${w ? "L" : "M"}${x(w).toFixed(1)},${y(p).toFixed(1)}`).join(" ");
  const area = `${d} L${x(SEMANAS)},${y(0)} L${x(0)},${y(0)} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={s.svg} role="img" aria-label="Curva S do avanço financeiro da obra">
      <defs>
        <linearGradient id="gS" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#178FC6" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#178FC6" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 25, 50, 75, 100].map((p) => (
        <g key={p}>
          <line x1={L} x2={W - R} y1={y(p)} y2={y(p)} className={s.grid} />
          <text x={L - 8} y={y(p) + 4} textAnchor="end" className={s.axis}>{p}%</text>
        </g>
      ))}
      {[0, 3, 6, 9, 12, 15, 18].map((w) => (
        <text key={w} x={x(w)} y={H - 14} textAnchor="middle" className={s.axis}>{w === 0 ? "início" : `S${w}`}</text>
      ))}
      <path d={area} fill="url(#gS)" />
      <path d={d} className={s.curve} />
      {[5, 9, 14].map((w) => (
        <g key={w}>
          <circle cx={x(w)} cy={y(pts[w])} r={5} fill="#F07D17" />
          <text x={x(w) + 8} y={y(pts[w]) - 8} className={s.label}>{Math.round(pts[w])}%</text>
        </g>
      ))}
    </svg>
  );
}

export default function Page() {
  const maior = Math.max(...CAPITULOS.map((c) => c.valor));
  return (
    <main className={s.page}>
      <Reveal />
      <a href={WA(MSG)} className={s.waFixo} aria-label="Falar no WhatsApp sobre a cabana">WhatsApp</a>

      {/* CABEÇALHO: VISITA 360° */}
      <section className={s.hero360}>
        <div className={s.h360Box}>
          <Hero360 />
          <div className={s.hero360Topo} />
        </div>
        <div className={s.hero360Card}>
          <span className={s.pill}>A cabana do vídeo do @obras_net</span>
          <h1>Entra na cabana em A. <em>Anda lá dentro.</em></h1>
          <div className={s.h360Preco}>
            <strong>{eur(VALOR_GLOBAL)}</strong>
            <small>valor global estimado · com IVA · projeto incluído · sem terreno</small>
          </div>
          <div className={s.ctas}>
            <a href={WA(MSG)} className={s.btnMain}>Quero esta cabana</a>
            <a href="#orcamento" className={s.btnGhost}>Ver o orçamento</a>
          </div>
          <a href="#numeros" className={s.h360Desce}>Desliza aqui para ver a planta, o orçamento e os pagamentos</a>
        </div>
      </section>

      {/* NÚMEROS */}
      <section id="numeros" className={s.stats} data-reveal>
        {[
          ["T2", "um quarto em baixo e outro no mezanino"],
          ["91 m²", "72 m² no rés-do-chão e 19 m² no mezanino"],
          ["6,93 m", "de pé-direito na sala, até ao cume"],
          ["4 a 6 meses", "de obra, depois da licença"],
        ].map(([a, b]) => (
          <div key={a} className={s.glass}><b>{a}</b><span>{b}</span></div>
        ))}
      </section>

      {/* A REGRA */}
      <section className={s.split} data-reveal>
        <div>
          <span className={s.kicker}>Um telhado que é a casa toda</span>
          <h2>Porque é que esta planta funciona</h2>
          <ul className={s.rules}>
            <li><i style={{ background: "#fde68a" }} /><span><b>A sala fica a sul, atrás do vidro.</b> A empena é toda envidraçada e abre para a varanda coberta.</span></li>
            <li><i style={{ background: "#bfdbfe" }} /><span><b>Os quartos ficam a norte.</b> Um no rés-do-chão e outro no mezanino, por cima da cozinha e da casa de banho.</span></li>
            <li><i style={{ background: "#d1d5db" }} /><span><b>Onde o telhado é baixo, há arrumação.</b> Abaixo de 1,80 m ficam os roupeiros, as gavetas e a bancada.</span></li>
          </ul>
          <p className={s.note}>Se o teu terreno tem outra orientação, rodamos e adaptamos a planta a ele. Isso faz parte do projeto.</p>
        </div>
        <figure className={s.planta}>
          <Image src="/cabana-em-a/planta.webp" alt="Planta da cabana em A com medidas: rés-do-chão de 8 por 9 metros, varanda de 2 metros e mezanino de 4,40 por 4,40 metros" width={1080} height={2360} sizes="(max-width: 900px) 100vw, 45vw" />
          <figcaption>Planta de estudo · base 8 × 9 m · varanda coberta de 2 m · telhado a 60° · cume a 6,93 m</figcaption>
        </figure>
      </section>

      {/* DIVISÕES */}
      <section className={s.block} data-reveal>
        <h2>Divisão a divisão</h2>
        <div className={s.rooms}>
          {DIVISOES.map(([n, a, t]) => (
            <div key={n} className={s.glass}><span className={s.roomA}>{a}</span><b>{n}</b><small>{t}</small></div>
          ))}
        </div>
        <p className={s.note}>Áreas de pavimento medidas no modelo 3D. Junto às águas do telhado a altura desce abaixo de 1,80 m: essa faixa está na planta a tracejado e serve de arrumação.</p>
      </section>

      {/* SOL */}
      <section className={s.block} data-reveal>
        <span className={s.kicker}>O sol faz o trabalho</span>
        <h2>Sombra no verão, sol no inverno</h2>
        <p className={s.sub}>A varanda de 2 m está desenhada para o sol do meio-dia em Portugal.</p>
        <div className={s.sol}>
          <figure>
            <Image src={`${V}/corte-verao.webp`} alt="Corte da cabana em A no verão: a varanda faz sombra ao vidro" width={1088} height={1088} sizes="(max-width: 700px) 100vw, 45vw" />
            <figcaption><b>Verão, ao meio-dia: sol a 75°.</b> A varanda faz sombra e o sol fica lá fora.</figcaption>
          </figure>
          <figure>
            <Image src={`${V}/corte-inverno.webp`} alt="Corte da cabana em A no inverno: o sol entra pelo vidro até ao fundo da sala" width={1088} height={1088} sizes="(max-width: 700px) 100vw, 45vw" />
            <figcaption><b>Inverno, ao meio-dia: sol a 28°.</b> Entra pelo vidro até ao fundo da sala e aquece a casa.</figcaption>
          </figure>
        </div>
      </section>

      {/* LSF */}
      <section className={s.split} data-reveal>
        <figure className={s.photo}>
          <Image src={`${V}/estrutura.webp`} alt="Estrutura em aço leve LSF da cabana em A, com um pórtico em A a cada 60 cm" width={1080} height={1920} sizes="(max-width: 900px) 100vw, 40vw" />
        </figure>
        <div>
          <span className={s.kicker}>Por dentro do telhado</span>
          <h2>Aço leve, obra seca, prazo curto</h2>
          <ul className={s.checks}>
            <li>Um pórtico em A a cada 60 cm, em perfis de aço galvanizado com revestimento Z275, calculados para cada casa.</li>
            <li>Estrutura cerca de 5 vezes mais leve do que alvenaria de betão, calculada pelo Eurocódigo 8 para sismos.</li>
            <li>Lã mineral em toda a envolvente e isolamento contínuo pelo exterior (ETICS) na empena norte.</li>
            <li>Obra em 4 a 6 meses, contra 14 a 18 meses na construção tradicional.</li>
          </ul>
          <a href={WA("Olá! Quero saber como é a construção em LSF da cabana em A.")} className={s.btnGhost}>Tirar dúvidas sobre o LSF</a>
        </div>
      </section>

      {/* ORÇAMENTO */}
      <section id="orcamento" className={s.block} data-reveal>
        <span className={s.kicker}>Transparência total</span>
        <h2>O orçamento, capítulo a capítulo</h2>
        <p className={s.sub}>Sem letras pequenas: vês onde vai cada euro da tua cabana.</p>
        <div className={s.table}>
          {CAPITULOS.map((c) => (
            <div key={c.n} className={s.row}>
              <div className={s.rowTop}>
                <b>{c.nome}</b>
                <span>{eur(c.valor)}</span>
              </div>
              <div className={s.track}><div className={s.fill} style={{ width: `${(c.valor / maior) * 100}%` }} /></div>
              <small>{c.inclui} · {pct(c.valor).toFixed(1).replace(".", ",")}% da casa</small>
            </div>
          ))}
        </div>
        <div className={s.totals}>
          <div><span>Construção da cabana</span><b>{eur(TOTAL_CASA)}</b></div>
          <div><span>Projeto de arquitetura, especialidades e licenciamento</span><b>{eur(PROJETO)}</b></div>
          <div><span>IVA</span><b>{eur(IVA)}</b></div>
          <div className={s.grand}><span>Valor global estimado, com IVA</span><b>{eur(VALOR_GLOBAL)}</b></div>
        </div>
        <p className={s.note}>As imagens e a visita 360° são ilustrações geradas a partir do modelo 3D da casa, com mobília e decoração que não estão incluídas no valor.</p>
        <p className={s.note}>Estimativa feita sobre o modelo de estudo, sem terreno. O valor final fecha-se com o projeto aprovado e depende do terreno (acessos, inclinação, muros e arranjos exteriores, que se orçamentam à parte) e dos acabamentos escolhidos.</p>
        <div className={s.ctas} style={{ marginTop: "1.2rem" }}>
          <a href="/cabana-em-a/orcamento-cabana-em-a.pdf" className={s.btnMain} download>Descarregar o orçamento completo (PDF)</a>
        </div>
      </section>

      {/* INCLUI */}
      <section className={s.block} data-reveal>
        <span className={s.kicker}>Sem surpresas</span>
        <h2>O que está incluído e o que não está</h2>
        <div className={s.incl}>
          <div className={s.glass}>
            <h3 className={s.inTitle}>Incluído no valor</h3>
            <ul className={s.yes}>{INCLUI.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className={s.glass}>
            <h3 className={s.outTitle}>Não incluído</h3>
            <ul className={s.no}>{NAO_INCLUI.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
        <p className={s.note}>Tudo o que não está incluído pode entrar na tua proposta: diz-nos o que queres e orçamentamos.</p>
      </section>

      {/* 15% */}
      <section className={s.block} data-reveal>
        <span className={s.kicker}>Não tens o dinheiro todo? É normal.</span>
        <h2>Começa com 15% e trava o preço da tua cabana</h2>
        <p className={s.sub}>Muita gente constrói com crédito à habitação. O banco pede o terreno, o projeto aprovado e o orçamento. Tu trazes o terreno; com os 15% tratamos do projeto, do licenciamento e do orçamento.</p>
        <div className={s.path}>
          {[
            ["1", "Tens o terreno", "É o ponto de partida que o banco exige."],
            ["2", "Pagas 15% de sinal", `${eur(VALOR_GLOBAL * 0.15)}. O preço da cabana fica travado.`],
            ["3", "Projeto e licenciamento", "Fazemos a arquitetura, as especialidades e o pedido na câmara."],
            ["4", "Vais ao banco", "Com o projeto aprovado e o orçamento, pedes o crédito à habitação."],
            ["5", "Arranca a obra", "Pagas 20% no início e o resto por fases, à medida que a casa cresce."],
          ].map(([n, t, x]) => (
            <div key={n} className={s.pathStep}><span>{n}</span><b>{t}</b><small>{x}</small></div>
          ))}
        </div>
        <div className={s.ctas} style={{ marginTop: "1.6rem" }}>
          <a href={WA("Olá! Quero travar o preço da cabana em A com os 15%. Como funciona?")} className={s.btnMain}>Quero travar o preço com 15%</a>
        </div>
        <p className={s.note}>A aprovação do crédito é decisão do banco. Nós entregamos-te o projeto aprovado e o orçamento detalhado de que precisas para o pedir.</p>
      </section>

      {/* MARCOS */}
      <section className={s.block} data-reveal>
        <span className={s.kicker}>Pagas à medida que vês a casa crescer</span>
        <h2>Marcos de pagamento</h2>
        <div className={s.marcos}>
          {MARCOS.map((m, i) => (
            <div key={m.titulo} className={s.marco} style={{ animationDelay: `${i * 90}ms` }}>
              <div className={s.marcoPct}>{m.pct}%</div>
              <div>
                <b>{i + 1}. {m.titulo}</b>
                <p>{m.texto}</p>
                <small>{eur((VALOR_GLOBAL * m.pct) / 100)}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CRONOGRAMA */}
      <section className={s.block} data-reveal>
        <span className={s.kicker}>Da licença às chaves</span>
        <h2>Cronograma da obra</h2>
        <p className={s.sub}>Cerca de 18 semanas de obra depois de emitida a licença. O tempo do licenciamento depende da câmara do teu concelho.</p>
        <div className={s.glassWide}><Gantt /></div>
      </section>

      <section className={s.block} data-reveal>
        <span className={s.kicker}>Curva S</span>
        <h2>Como avança o investimento</h2>
        <p className={s.sub}>Percentagem acumulada do valor da obra, semana a semana. O ritmo acelera na estrutura e no vidro e abranda nos acabamentos.</p>
        <div className={s.glassWide}><CurvaS /></div>
      </section>

      {/* COMO COMPRAR */}
      <section className={s.split} data-reveal>
        <figure className={s.photo}>
          <Image src={`${V}/fora-noite.webp`} alt="Cabana em A à noite, com a empena de vidro iluminada" width={1088} height={1920} sizes="(max-width: 900px) 100vw, 40vw" />
        </figure>
        <div>
          <span className={s.kicker}>Como comprar</span>
          <h2>Seis passos até às chaves</h2>
          <ol className={s.steps}>
            <li><b>Conversa</b> Mostras-nos o terreno e o que queres mudar.</li>
            <li><b>Proposta</b> Fechamos o valor para o teu terreno.</li>
            <li><b>Sinal de 15%</b> Travamos o preço e começamos o projeto e o licenciamento.</li>
            <li><b>Banco</b> Com o projeto aprovado, pedes o crédito se precisares.</li>
            <li><b>Obra</b> 20% no arranque e o resto por fases, em 4 a 6 meses.</li>
            <li><b>Chaves</b> Entregamos a cabana pronta a morar.</li>
          </ol>
          <a href={WA(MSG)} className={s.btnMain}>Começar pelo passo 1</a>
        </div>
      </section>

      {/* FAQ */}
      <section className={s.block} data-reveal>
        <h2>Perguntas que nos fazem sempre</h2>
        <div className={s.faq}>
          {[
            ["O terreno está incluído?", "Não. O valor é da cabana, do projeto e do licenciamento. Se ainda não tens terreno, ajudamos-te a avaliar um antes de o comprares."],
            ["Posso pôr a cabana num terreno rústico?", "Só se a câmara licenciar habitação nesse terreno. Na maior parte dos terrenos rústicos não se pode construir casa; nalguns concelhos o PDM permite, com condições. Antes de comprares um terreno, envia-nos a localização ou a caderneta e vemos contigo o que a câmara deixa construir lá."],
            ["Posso mudar a planta?", "Sim. Rodamos a casa conforme a orientação do teu terreno e ajustamos divisões e acabamentos no projeto."],
            ["A casa fica igual às imagens?", "As imagens mostram a cabana com guardas em vidro, cozinha e mobília; o valor inclui guardas em aço. O valor base inclui o que está na lista de incluídos; o resto são opções que orçamentamos na tua proposta."],
            ["O preço pode mudar?", "Esta é uma estimativa sobre o modelo de estudo. O valor fecha-se na proposta para o teu terreno e, quando pagas o sinal de 15%, fica travado."],
            ["Posso usar crédito à habitação?", "Sim. Com o terreno e o sinal de 15% fazemos o projeto e o licenciamento; com o projeto aprovado e o orçamento pedes o crédito ao banco. A aprovação é decisão do banco."],
            ["A cozinha, os eletrodomésticos e os roupeiros estão incluídos?", "Não. Deixamos a cozinha com as canalizações e os pontos elétricos prontos; os móveis, a bancada, os eletrodomésticos e os roupeiros podem ser acrescentados à proposta."],
            ["A ligação à água, aos esgotos e à luz está incluída?", "Fazemos todas as redes da casa até 5 m de distância, o quadro técnico e a caixa do contador. Se a casa ficar longe da rua, o percurso extra é orçamentado conforme o terreno. A ligação à rede pública é feita e cobrada pelas entidades da tua região (serviços de águas e saneamento, e a distribuidora de eletricidade)."],
            ["Uma casa em aço aguenta sismos?", "A estrutura é calculada pelo Eurocódigo 8, a norma europeia para sismos, e é muito mais leve do que uma casa de betão."],
          ].map(([q, a]) => (
            <details key={q} className={s.glass}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FECHO */}
      <section className={s.final} data-reveal>
        <h2>Gostaste da cabana? Falamos sobre o teu terreno.</h2>
        <p>Envia-nos a localização ou a caderneta do terreno e respondemos com o que é possível construir lá.</p>
        <a href={WA(MSG)} className={s.btnMain}>Falar no WhatsApp</a>
        <small>OBRASNET · construção em LSF desde 2016 · Alvará IMPIC 94665</small>
      </section>
    </main>
  );
}

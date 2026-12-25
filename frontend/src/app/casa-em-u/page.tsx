import type { Metadata } from "next";
import Image from "next/image";
import s from "./casau.module.css";
import Reveal from "./Reveal";
import WaFixo from "./WaFixo";
import Promessa from "../pacote-tecnico/Promessa";
import Oferta from "../pacote-tecnico/Oferta";
import OrcamentoPdf from "./OrcamentoPdf";
import {
  CAPITULOS, TOTAL_CASA, PROJETO, IVA, VALOR_GLOBAL,
  MARCOS, TAREFAS, SEMANAS, eur, INCLUI, NAO_INCLUI,
} from "./dados";

// Casa em U (Viral 18, planta 21): moradia T3 térrea com suíte, isolada, lote-tipo de 18 × 25 m. Planta verificada a 16/12/2026 (54 regras, 0 falhas).
// Orçamento-modelo MOD-CASAU-01 (skill orcamento-lsf-obrasnet, 25/12/2026), como nas outras páginas de venda.
const URL = "https://casaslsf.com/casa-em-u";
const WA = (msg: string) => `https://wa.me/351930423456?text=${encodeURIComponent(msg)}`;
const MSG = "Olá! Vi a Casa em U (T3 térrea com pátio) e quero a proposta para o meu lote.";

export const metadata: Metadata = {
  title: "Casa em U: moradia T3 térrea com pátio, num lote de 18 × 25 m — plantas grátis, DWG e proposta",
  description:
    "Moradia T3 térrea com suíte, em U, à volta de um pátio aberto a sul: 135 m² num só piso, 3 m livres de cada lado e nenhuma janela de quarto, sala ou cozinha virada ao vizinho. Plantas grátis, projeto em DWG editável e construção em aço leve pela OBRASNET.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Casa em U: tudo num piso, à volta de um pátio com sol o dia inteiro",
    description: "T3 térrea com suíte e pátio, num lote de 18 × 25 m. Plantas grátis, projeto em DWG e proposta de construção.",
    url: URL,
    images: ["/casa-em-u/og.jpg"],
    type: "website",
  },
};

const pct = (v: number) => (v / TOTAL_CASA) * 100;

function Gantt() {
  const W = 900, rowH = 34, left = 220, top = 30;
  const H = top + TAREFAS.length * rowH + 20;
  const wx = (w: number) => left + ((w - 1) / SEMANAS) * (W - left - 70);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={s.svg} role="img" aria-label={`Cronograma da obra em ${SEMANAS} semanas`}>
      {Array.from({ length: Math.floor(SEMANAS / 4) + 1 }, (_, i) => i * 4 + 1).map((w) => (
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

function GanttLista() {
  return (
    <ol className={s.ganttM} aria-label={`Cronograma da obra em ${SEMANAS} semanas`}>
      {TAREFAS.map((t) => (
        <li key={t.nome}>
          <div><b>{t.nome}</b><span>semanas {t.ini} a {t.fim}</span></div>
          <i><em style={{ left: `${((t.ini - 1) / SEMANAS) * 100}%`, width: `${((t.fim - t.ini + 1) / SEMANAS) * 100}%`, background: t.cor }} /></i>
        </li>
      ))}
    </ol>
  );
}

const GALERIA: [string, string][] = [
  ["vista-aerea", "De cima: o U aberto a sul"],
  ["patio", "O pátio com deck, entre as duas alas"],
  ["jardim", "O pátio visto do jardim"],
  ["planta3d", "A casa por dentro, vista de cima"],
  ["lote", "O lote de 18 × 25 m, antes da casa"],
];

const OBRAS: [string, string][] = [
  ["obra-4", "Moradia térrea, pronta"],
  ["obra-3", "Moradia térrea com a fachada fechada"],
  ["obra-6", "Estrutura em aço leve montada"],
  ["obra-5", "Estrutura em aço leve de dois pisos"],
  ["obra-1", "Moradia de dois pisos, pronta"],
  ["obra-2", "Moradia pronta, vista de drone"],
];

export default function Page() {
  const maior = Math.max(...CAPITULOS.map((c) => c.valor));
  const sinal = eur(VALOR_GLOBAL * 0.15);
  return (
    <main className={s.page}>
      <Reveal />
      <WaFixo href={WA(MSG)} />

      {/* TOPO: primeiro o que o Reel prometeu (a planta, grátis); logo abaixo, o pacote técnico em DWG (ticket baixo) */}
      <div className={s.heroCasa} style={{ paddingTop: 0, paddingBottom: 0 }}>
        <Promessa
          kicker="Casa em U · T3 térrea · lote de 18 × 25 m"
          titulo="As duas plantas da Casa em U, grátis"
          texto="Moradia T3 térrea com suíte, à volta de um pátio aberto a sul: 135 m² num só piso, 3 m livres de cada lado e nenhuma janela de quarto, sala ou cozinha virada ao vizinho. Recebe por email a planta de Portugal (lote de 18 × 25 m) e a do Brasil (lote de 15 × 25 m), com as áreas de cada divisão."
          img="/casa-em-u/planta.webp" w={1200} h={1517}
          alt="Planta da Casa em U térrea: ala da suíte, ala dos dois quartos e, ao centro, sala, jantar e cozinha à volta do pátio, com as áreas de cada divisão"
          ficheiro="/casa-em-u/plantas-casa-em-u-obrasnet.pdf" nomeFicheiro="plantas-casa-em-u-obrasnet.pdf"
          botao="Receber as plantas grátis"
          captura="/planta/casa-em-u"
          nota="Plantas de estudo, sem revisão de arquiteto · os afastamentos e a área de implantação mudam de câmara para câmara"
        />

        <Oferta modelo="casa-em-u" amostras={[["/pacote-tecnico/casa-em-u-planta.webp", "Planta com cotas (A01)"], ["/pacote-tecnico/casa-em-u-cobertura.webp", "Cobertura (A03)"], ["/pacote-tecnico/casa-em-u-alcados.webp", "Alçados norte e sul (A04)"], ["/pacote-tecnico/casa-em-u-cortes.webp", "Cortes A-A e B-B (A06)"]]} />
      </div>

      {/* A CASA CONSTRUÍDA PELA OBRASNET: o preço chave na mão, os 15% e o vídeo */}
      <section className={s.heroCasa} style={{ paddingTop: 40 }}>
        <div className={s.heroCasaTopo}>
          <div>
            <span className={s.pill}>Casa em U · T3 · 135 m² · térrea · em aço leve</span>
            <h2>Tudo num piso, à volta de um pátio. <em>Também construímos a Casa em U para ti.</em></h2>
            <p>Num lote de moradia isolada, as janelas acabam quase sempre viradas para o muro do vizinho. Aqui a casa abre-se em U para sul: o pátio tem luz o dia inteiro e fica entre as duas alas, onde os vizinhos não te veem. Construída em aço leve (LSF) pela OBRASNET, com projeto e licenciamento incluídos.</p>
          </div>
          <div className={s.heroPreco}>
            <small>Chave na mão · T3 · com IVA · projeto incluído · sem terreno</small>
            <strong>{eur(VALOR_GLOBAL)}</strong>
            <span className={s.start}>Começas com <b>15% ({sinal})</b> e travas o preço</span>
            <div className={s.ctas}>
              <a href={WA(MSG)} className={s.btnMain}>Quero esta casa</a>
              <a href="#orcamento" className={s.btnGhost}>Ver o orçamento</a>
            </div>
            <a href="#obras" className={s.confianca}>OBRASNET · LSF desde 2016 · Alvará IMPIC 94665 · <u>ver obras reais</u></a>
          </div>
        </div>
        <div id="visita" className={s.heroVisita}>
          <div id="video" className={s.vslBloco}>
            <div className={s.vslVideo}>
              <video src="/casa-em-u/vsl.mp4" poster="/casa-em-u/vsl-capa.jpg" controls playsInline preload="metadata" />
            </div>
            <div className={s.vslTxt}>
              <span className={s.kicker}>A casa em 1 minuto</span>
              <h2>Uma ala para os pais, outra para os filhos. <em>O pátio ao meio.</em></h2>
              <ul>
                <li>O U abre a sul: o pátio tem luz o dia inteiro e fica entre as duas alas.</li>
                <li>Sala, jantar e cozinha abrem para o pátio e para a rua: com janelas frente a frente, o ar atravessa a casa.</li>
                <li>Os quartos dos filhos viram-se ao pátio e apanham o sol da manhã; o corredor fica a poente e protege-os do calor da tarde.</li>
                <li>3 m de cada lado, 5 m à frente e 6,2 m atrás: nada encostado ao muro.</li>
              </ul>
              <div className={s.ctas}>
                <a href="#orcamento" className={s.btnMain}>Ver o orçamento</a>
                <a href="#pacote" className={s.btnGhost}>Projeto em DWG</a>
              </div>
            </div>
          </div>
          <div className={s.galeria}>
            {GALERIA.map(([f, legenda], i) => (
              <figure key={f}>
                <Image src={`/casa-em-u/${f}.webp`} alt={`${legenda}. Visualização 3D da Casa em U.`} width={1080} height={1906} sizes="(max-width: 700px) 64vw, (max-width: 900px) 33vw, 20vw" priority={i < 2} />
                <figcaption>{legenda}</figcaption>
              </figure>
            ))}
          </div>
          <p className={s.galeriaDica}>Arrasta para ver a casa</p>
        </div>
      </section>

      {/* NÚMEROS */}
      <section id="numeros" className={s.stats} data-reveal>
        {[
          ["T3", "suíte para os pais e 2 quartos para os filhos"],
          ["135 m²", "tudo num piso, num lote de 18 × 25 m"],
          ["3 m", "livres de cada lado, sem janelas de quartos viradas ao vizinho"],
          ["4 a 6 meses", "de obra, depois da licença"],
        ].map(([a, b]) => (
          <div key={a} className={s.glass}><b>{a}</b><span>{b}</span></div>
        ))}
      </section>

      {/* PROVA: obras reais */}
      <section id="obras" className={s.block} data-reveal>
        <span className={s.kicker}>Não é só 3D</span>
        <h2>Casas reais, construídas pela OBRASNET</h2>
        <p className={s.sub}>Construímos em aço leve desde 2016. Estas são obras nossas, da estrutura à casa pronta.</p>
        <div className={s.obras}>
          {OBRAS.map(([f, legenda]) => (
            <figure key={f}>
              <Image src={`/moradia-t4-em-u/obras/${f}.webp`} alt={`${legenda}. Obra real da OBRASNET.`} width={1200} height={900} sizes="(max-width: 700px) 82vw, 33vw" />
              <figcaption>{legenda}</figcaption>
            </figure>
          ))}
        </div>
        <div className={s.selos}>
          <span>Alvará IMPIC 94665</span>
          <span>Construção em LSF desde 2016</span>
          <span>Sede em Mem Martins, Sintra</span>
          <a href="https://www.instagram.com/obras_net/" target="_blank" rel="noopener">Ver as obras no Instagram @obras_net</a>
        </div>
      </section>

      {/* A REGRA: porque esta casa funciona */}
      <section id="porque" className={s.split} data-reveal>
        <figure className={s.photo}>
          <Image src="/casa-em-u/patio.webp" alt="Pátio da Casa em U, com deck, entre as duas alas" width={1080} height={1906} sizes="(max-width: 900px) 100vw, 45vw" />
        </figure>
        <div>
          <span className={s.kicker}>Porque é que a casa tem a forma de um U</span>
          <h2>Os problemas da moradia isolada, resolvidos na planta</h2>
          <ul className={s.checks}>
            <li><b>O sol.</b> O U abre a sul e o pátio tem luz o dia inteiro. O corredor fica do lado do poente e protege os quartos do calor da tarde.</li>
            <li><b>O vizinho.</b> 3 m de cada lado e nenhuma janela de quarto, sala ou cozinha virada ao vizinho. Nas fachadas laterais só há janelas de corredor, hall, lavandaria e casa de banho.</li>
            <li><b>O espaço.</b> Com o meio vazio parece que se perde área, mas é ao contrário: cada divisão ganha uma frente para o exterior. São 135 m² com 30% de implantação: sobra jardim à frente, atrás e dos dois lados.</li>
            <li><b>O ar.</b> A sala e a cozinha têm janelas frente a frente, para o pátio e para a rua: o ar atravessa a casa.</li>
          </ul>
        </div>
      </section>

      {/* DIVISÕES: as duas alas e a zona social */}
      <section id="fogos" className={s.split} data-reveal>
        <div>
          <span className={s.kicker}>Uma casa para a família toda</span>
          <h2>Divisão a divisão</h2>
          <div className={s.fogos}>
            <div className={s.glass} style={{ gridColumn: "1 / -1" }}>
              <span className={s.pill}>Ao centro</span>
              <h3>Sala, jantar e cozinha · 51,2 m² úteis</h3>
              <p>A zona de todos, aberta para o pátio e para a rua.</p>
              <ul>
                <li>Cozinha e jantar <b>21,4 m²</b></li>
                <li>Sala <b>21,7 m²</b></li>
                <li>Hall de entrada <b>8,1 m²</b></li>
              </ul>
            </div>
            <div className={s.glass}>
              <span className={s.pill}>Ala dos pais</span>
              <h3>Suíte · 24,6 m² úteis</h3>
              <p>Virada ao jardim, com antecâmara e casa de banho própria.</p>
              <ul>
                <li>Suíte <b>12,8 m²</b></li>
                <li>Casa de banho da suíte <b>3,7 m²</b></li>
                <li>Antecâmara <b>4,6 m²</b></li>
                <li>Lavandaria e despensa <b>3,5 m²</b></li>
              </ul>
            </div>
            <div className={s.glass}>
              <span className={s.pill}>Ala dos filhos</span>
              <h3>2 quartos · 36,9 m² úteis</h3>
              <p>Virados ao pátio, com o sol da manhã.</p>
              <ul>
                <li>Quarto 2 <b>13,5 m²</b></li>
                <li>Quarto 3 <b>9,8 m²</b></li>
                <li>Casa de banho adaptável, com banheira <b>7,6 m²</b></li>
                <li>Corredor <b>6,0 m²</b></li>
              </ul>
            </div>
          </div>
          <p className={s.note}>A planta foi verificada pelo RGEU, compartimento a compartimento: 54 regras conferidas, 0 falhas. É uma planta de estudo, sem revisão de arquiteto. No Brasil o sol do meio-dia está a norte: vira-se a planta e, com 1,5 m de cada lado, cabe num lote de 15 × 25 m.</p>
        </div>
        <figure className={s.planta}>
          <Image src="/casa-em-u/planta.webp" alt="Planta da Casa em U térrea, com as áreas de cada divisão" width={1200} height={1517} sizes="(max-width: 900px) 100vw, 45vw" />
          <figcaption>Planta de estudo · lote de 18 × 25 m · implantação 134,8 m² (30,0%)</figcaption>
          <a href="/planta/casa-em-u" className={`${s.btnGhost} ${s.plantaBaixar}`}>Receber as plantas por email</a>
        </figure>
      </section>

      {/* CONSTRUÇÃO EM AÇO LEVE */}
      <section id="estrutura" className={s.split} data-reveal>
        <figure className={s.photo}>
          <Image src="/casa-em-u/jardim.webp" alt="Casa em U vista do jardim, com o pátio entre as duas alas" width={1080} height={1906} sizes="(max-width: 900px) 100vw, 45vw" />
        </figure>
        <div>
          <span className={s.kicker}>Como a construímos</span>
          <h2>Em aço leve, com o orçamento fechado linha a linha</h2>
          <ul className={s.checks}>
            <li>Perfis de aço galvanizado com revestimento Z275.</li>
            <li>Estrutura muito mais leve do que a de betão, calculada pelo Eurocódigo 8 para sismos.</li>
            <li>Vida útil da estrutura de mais de 100 anos, e os bancos financiam casas em LSF.</li>
            <li>Obra em 4 a 6 meses depois da licença, contra 14 a 18 meses na construção tradicional.</li>
          </ul>
          <a href={WA("Olá! Quero saber como é a construção em LSF da Casa em U.")} className={s.btnGhost}>Tirar dúvidas sobre o LSF</a>
        </div>
      </section>

      {/* ORÇAMENTO: o total à vista; os capítulos abrem a pedido */}
      <section id="orcamento" className={s.block} data-reveal>
        <span className={s.kicker}>Transparência total</span>
        <h2>O orçamento, sem letras pequenas</h2>
        <p className={s.sub}>Vês o valor global da casa e, se quiseres, onde vai cada euro.</p>
        <div className={`${s.totals} ${s.totalsTopo}`}>
          <div><span>Construção da casa</span><b>{eur(TOTAL_CASA)}</b></div>
          <div><span>Projeto de arquitetura, especialidades e licenciamento</span><b>{eur(PROJETO)}</b></div>
          <div><span>IVA</span><b>{eur(IVA)}</b></div>
          <div className={s.grand}><span>Valor global estimado, com IVA</span><b>{eur(VALOR_GLOBAL)}</b></div>
        </div>
        <details className={s.capitulos}>
          <summary>Ver os {CAPITULOS.length} capítulos, um a um</summary>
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
        </details>
        <p className={s.note}>Estimativa feita sobre a planta de estudo, sem terreno. O valor final fecha-se com o projeto aprovado e depende do terreno (acessos, inclinação, muros e arranjos exteriores, que se orçamentam à parte) e dos acabamentos escolhidos.</p>
        <div className={s.ctas} style={{ marginTop: "1.2rem" }}>
          <OrcamentoPdf wa={WA(MSG)} />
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

      {/* COMO COMPRAR: os 15% e os passos */}
      <section id="comprar" className={s.split} data-reveal>
        <figure className={s.photo}>
          <Image src="/casa-em-u/vista-aerea.webp" alt="Casa em U vista de cima, com o pátio aberto a sul e a piscina no jardim" width={1080} height={1906} sizes="(max-width: 900px) 100vw, 40vw" style={{ objectPosition: "50% 60%" }} />
        </figure>
        <div>
          <span className={s.kicker}>Não tens o dinheiro todo? É normal.</span>
          <h2>Começa com 15% e trava o preço da tua casa</h2>
          <p className={s.sub}>Muita gente constrói com crédito à habitação. O banco pede o terreno, o projeto aprovado e o orçamento. Tu trazes o lote; com os 15% tratamos do resto.</p>
          <ol className={s.steps}>
            <li><b>Conversa</b> Mostras-nos o lote e o que queres mudar. Fechamos o valor para o teu terreno.</li>
            <li><b>Sinal de 15%</b> {sinal}. O preço fica travado.</li>
            <li><b>Projeto e licenciamento</b> Fazemos a arquitetura, as especialidades e o pedido na câmara.</li>
            <li><b>Banco</b> Com o projeto aprovado e o orçamento, pedes o crédito se precisares.</li>
            <li><b>Obra</b> 20% no arranque e o resto por fases, em cerca de 6 meses.</li>
            <li><b>Chaves</b> Entregamos a casa pronta a morar.</li>
          </ol>
          <a href={WA("Olá! Quero travar o preço da Casa em U com os 15%. Como funciona?")} className={s.btnMain}>Quero travar o preço com 15%</a>
          <p className={s.note}>A aprovação do crédito é decisão do banco. Nós entregamos-te o projeto aprovado e o orçamento detalhado de que precisas para o pedir.</p>
        </div>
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
        <p className={s.sub}>Cerca de {SEMANAS} semanas de obra depois de emitida a licença. O tempo do licenciamento depende da câmara do teu concelho.</p>
        <div className={`${s.glassWide} ${s.ganttPc}`}><Gantt /></div>
        <GanttLista />
      </section>

      {/* FAQ */}
      <section className={s.block} data-reveal>
        <h2>Perguntas que nos fazem sempre</h2>
        <div className={s.faq}>
          {[
            ["O terreno está incluído?", "Não. A Casa em U foi desenhada para um lote de moradia isolada com 18 × 25 m. Se tens um lote parecido, adaptamos a casa a ele; se ainda não tens, ajudamos-te a avaliar um antes de o comprares."],
            ["Esta casa serve no meu lote?", "Precisa de cerca de 18 m de frente para ficar com 3 m livres de cada lado. Os afastamentos e a área que se pode ocupar mudam de câmara para câmara e de loteamento para loteamento: confirmamos isso contigo antes de avançar."],
            ["E se a rua do meu lote não ficar a norte?", "A planta foi pensada com a rua a norte e o pátio aberto a sul. Com outra orientação, rodamos ou espelhamos a casa no projeto, para o pátio e os quartos continuarem a receber sol."],
            ["O preço pode mudar?", "Este é um orçamento-modelo sobre a planta de estudo. O valor fecha-se na proposta para o teu lote e, quando pagas o sinal de 15%, fica travado."],
            ["A piscina e o deck estão incluídos?", "O deck do pátio está no valor. A piscina, os lugares de estacionamento, os muros e o jardim dependem do terreno e são orçamentados na tua proposta."],
            ["A cozinha, os eletrodomésticos e os roupeiros estão incluídos?", "Não. Deixamos a cozinha com as canalizações e os pontos elétricos prontos; os móveis, a bancada, os eletrodomésticos e os roupeiros podem ser acrescentados à proposta."],
            ["O que é o projeto em DWG?", "São os desenhos da casa em ficheiro editável, para o teu arquiteto adaptar ao teu terreno. Não é um projeto licenciado nem assinado. Se depois construíres connosco, o projeto completo e o licenciamento fazem parte da proposta."],
            ["Posso usar crédito à habitação?", "Sim. Com o lote e o sinal de 15% fazemos o projeto e o licenciamento; com o projeto aprovado e o orçamento pedes o crédito ao banco. A aprovação é decisão do banco."],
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
        <h2>Tens lote? Pede a proposta da Casa em U.</h2>
        <p>Envia-nos a localização ou a caderneta do lote e respondemos com o que é possível construir lá.</p>
        <a href={WA(MSG)} className={s.btnMain}>Falar no WhatsApp</a>
        <small>OBRASNET · construção em LSF desde 2016 · Alvará IMPIC 94665</small>
      </section>
    </main>
  );
}

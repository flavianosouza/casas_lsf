import type { Metadata } from "next";
import Image from "next/image";
import s from "./t3.module.css";
import Reveal from "./Reveal";
import PlantaLoja from "./PlantaLoja";
import WaFixo from "./WaFixo";
import VisitaDentro from "./VisitaDentro";
import OrcamentoPdf from "./OrcamentoPdf";
import Promessa from "../pacote-tecnico/Promessa";
import Oferta from "../pacote-tecnico/Oferta";

import {
  CAPITULOS, TOTAL_CASA, PROJETO, IVA, VALOR_GLOBAL, PISCINA,
  MARCOS, TAREFAS, SEMANAS, eur, INCLUI, NAO_INCLUI,
} from "./dados";
import { PRODUTOS, TOTAL_MOBILIA, ZONAS, DATA_PRECOS } from "./mobilia";

const URL = "https://casaslsf.com/moradia-t4-em-u";
const WA = (msg: string) => `https://wa.me/351930423456?text=${encodeURIComponent(msg)}`;
const MSG_SEM = "Olá! Quero a moradia T4 em U sem mobília (chave na mão). Podem enviar a proposta para o meu terreno?";
const MSG_COM = "Olá! Quero a moradia T4 em U já com a mobília da visita 360°. Podem enviar a proposta para o meu terreno?";
const MSG = "Olá! Vi a moradia T4 em U com pátio no Instagram e quero saber mais para o meu terreno.";

export const metadata: Metadata = {
  title: "Moradia T4 em U com pátio em LSF — planta, orçamento e prazos",
  description:
    "A T4 em U com pátio do @obras_net: planta à volta de um pátio abrigado, orçamento detalhado por capítulos, marcos de pagamento e cronograma da obra. Projeto e licenciamento incluídos.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Moradia T4 em U com pátio em LSF — planta e orçamento completos",
    description: "Planta, orçamento detalhado, marcos de pagamento e cronograma. Construção em aço leve pela OBRASNET.",
    url: URL,
    images: ["/moradia-t4-em-u/vista-dia.webp"],
    type: "website",
  },
};

const pct = (v: number) => (v / TOTAL_CASA) * 100;

function Gantt() {
  const W = 900, rowH = 34, left = 210, top = 30;
  const H = top + TAREFAS.length * rowH + 20;
  const wx = (w: number) => left + ((w - 1) / SEMANAS) * (W - left - 70);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={s.svg} role="img" aria-label="Cronograma da obra em 24 semanas">
      {Array.from({ length: SEMANAS / 4 + 1 }, (_, i) => i * 4 + 1).map((w) => (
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

/** Cronograma para o telemóvel: uma linha por tarefa, com a barra na posição certa das 24 semanas (cabe no ecrã, sem arrastar). */
function GanttLista() {
  return (
    <ol className={s.ganttM} aria-label="Cronograma da obra em 24 semanas">
      {TAREFAS.map((t) => (
        <li key={t.nome}>
          <div><b>{t.nome}</b><span>semanas {t.ini} a {t.fim}</span></div>
          <i><em style={{ left: `${((t.ini - 1) / SEMANAS) * 100}%`, width: `${((t.fim - t.ini + 1) / SEMANAS) * 100}%`, background: t.cor }} /></i>
        </li>
      ))}
    </ol>
  );
}

const OBRAS: [string, string][] = [
  ["obra-1", "Moradia de dois pisos, pronta"],
  ["obra-2", "Moradia pronta, vista de drone"],
  ["obra-3", "Moradia térrea com a fachada fechada"],
  ["obra-4", "Moradia térrea, pronta"],
  ["obra-5", "Estrutura em aço leve de dois pisos"],
  ["obra-6", "Estrutura em aço leve montada"],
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
          kicker="Comentaste T4? Aqui está a planta"
          titulo="A planta da casa em U, grátis"
          texto="T4 com escritório, térrea, à volta de um pátio com piscina aberto a sul, num lote de 26 × 40 m. Recebe a planta por email, com as áreas de cada divisão."
          img="/moradia-t4-em-u/planta.webp" w={1200} h={2133}
          alt="Planta da moradia T4 em U com pátio, com as áreas de cada divisão"
          ficheiro="/moradia-t4-em-u/planta-moradia-t4-em-u-obrasnet.jpg" nomeFicheiro="planta-moradia-t4-em-u-obrasnet.jpg"
          botao="Receber a planta grátis"
          captura="/planta/t4-em-u"
          nota="Planta de estudo, sem revisão de arquiteto · moradia isolada"
        />
        <Oferta modelo="moradia-t4-em-u" amostras={[["/pacote-tecnico/moradia-t4-em-u-planta.webp", "Planta cotada (A01)"], ["/pacote-tecnico/moradia-t4-em-u-alcados.webp", "Alçados (A04)"], ["/pacote-tecnico/moradia-t4-em-u-cortes.webp", "Cortes (A05)"], ["/pacote-tecnico/moradia-t4-em-u-pormenores.webp", "Pormenores construtivos (A06)"]]} />
      </div>

      {/* A CASA CONSTRUÍDA PELA OBRASNET: o preço chave na mão, os 15% e a visita por dentro (desceu para depois do pacote) */}
      <section className={s.heroCasa} style={{ paddingTop: 40 }}>
        <div className={s.heroCasaTopo}>
          <div>
            <span className={s.pill}>Moradia T4 em U · 260 m² · 1 piso · chave na mão</span>
            <h2>A piscina que os vizinhos não veem. <em>Também construímos a casa em U para ti.</em></h2>
            <p>Quatro quartos, escritório e garagem à volta de um pátio abrigado. Construída em aço leve (LSF) pela OBRASNET, com projeto e licenciamento incluídos.</p>
          </div>
          <div className={s.heroPreco}>
            <small>Chave na mão · com IVA · projeto incluído · sem terreno</small>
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
          <VisitaDentro wa={WA(MSG)} />
        </div>
      </section>

      {/* NÚMEROS */}
      <section id="numeros" className={s.stats} data-reveal>
        {[
          ["T4 + 1", "suíte, 3 quartos e escritório, 3 casas de banho"],
          ["260 m²", "de construção, com garagem de 25,9 m²"],
          ["1 piso", "sem escadas, para toda a vida"],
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

      {/* A REGRA */}
      <section className={s.split} data-reveal>
        <div>
          <span className={s.kicker}>Uma casa à volta do pátio</span>
          <h2>Porque é que esta planta funciona</h2>
          <ul className={s.rules}>
            <li><i style={{ background: "#fde68a" }} /><span><b>A sala ao centro, virada ao pátio.</b> O U abre a sul: a sala tem luz o dia inteiro e continua lá fora.</span></li>
            <li><i style={{ background: "#bfdbfe" }} /><span><b>Uma ala para os pais, outra para os filhos.</b> De manhã o sol entra numa ala, à tarde na outra.</span></li>
            <li><i style={{ background: "#d1d5db" }} /><span><b>A casa corta o vento norte.</b> O pátio fica abrigado e todas as divisões abrem para ele. A garagem fica do lado da rua.</span></li>
          </ul>
          <p className={s.note}>Se o teu terreno tem outra orientação, rodamos e adaptamos a planta a ele. Isso faz parte do projeto.</p>
        </div>
        <figure className={s.planta}>
          <Image src="/moradia-t4-em-u/planta.webp" alt="Planta da moradia T4 em U com pátio, com áreas de cada divisão" width={1200} height={2133} sizes="(max-width: 900px) 100vw, 45vw" />
          <figcaption>Planta de estudo · casa em U aberta a sul · implantação 260 m²</figcaption>
        </figure>
      </section>

      {/* DIVISÕES */}
      <section className={s.block} data-reveal>
        <h2>Divisão a divisão</h2>
        <div className={s.rooms}>
          {[
            ["Sala e jantar", "35,9 m²", "Ao centro do U, aberta para o pátio"],
            ["Cozinha", "10,4 m²", "Ao lado da sala, com despensa de 9,3 m²"],
            ["Suíte", "19,7 m²", "Com closet de 5,6 m² e casa de banho de 6,7 m²"],
            ["Quarto 2", "15,0 m²", "Na ala dos filhos"],
            ["Quartos 3 e 4", "11,3 m²", "Cada um, com casa de banho de 8,0 m² ao lado"],
            ["Escritório", "15,0 m²", "Para trabalhar em casa"],
            ["Lavandaria", "10,6 m²", "Longe da zona social"],
            ["Garagem", "25,9 m²", "Do lado da rua, com entrada para casa"],
          ].map(([n, a, t]) => (
            <div key={n} className={s.glass}><span className={s.roomA}>{a}</span><b>{n}</b><small>{t}</small></div>
          ))}
        </div>
      </section>

      {/* LSF */}
      <section className={s.split} data-reveal>
        <figure className={s.photo}>
          <Image src="/moradia-t4-em-u/estrutura-lsf.webp" alt="Estrutura em aço leve LSF da moradia T4 em U" width={1408} height={1824} sizes="(max-width: 900px) 100vw, 40vw" />
        </figure>
        <div>
          <span className={s.kicker}>Por dentro das paredes</span>
          <h2>Aço leve, obra seca, prazo curto</h2>
          <ul className={s.checks}>
            <li>Perfis de aço galvanizado com revestimento Z275, calculados para cada casa.</li>
            <li>Estrutura cerca de 5 vezes mais leve do que alvenaria de betão, calculada pelo Eurocódigo 8 para sismos.</li>
            <li>Fachada com isolamento contínuo pelo exterior (ETICS) e lã mineral nas paredes.</li>
            <li>Obra em 4 a 6 meses, contra 14 a 18 meses na construção tradicional.</li>
          </ul>
          <a href={WA("Olá! Quero saber como é a construção em LSF da moradia T4 em U com pátio.")} className={s.btnGhost}>Tirar dúvidas sobre o LSF</a>
        </div>
      </section>

      {/* ORÇAMENTO: o total à vista; os 16 capítulos abrem a pedido */}
      <section id="orcamento" className={s.block} data-reveal>
        <span className={s.kicker}>Transparência total</span>
        <h2>O orçamento, sem letras pequenas</h2>
        <p className={s.sub}>Vês o valor global e, se quiseres, onde vai cada euro da tua casa.</p>
        <div className={`${s.totals} ${s.totalsTopo}`}>
          <div><span>Construção da casa</span><b>{eur(TOTAL_CASA)}</b></div>
          <div><span>Projeto de arquitetura, especialidades e licenciamento</span><b>{eur(PROJETO)}</b></div>
          <div><span>IVA</span><b>{eur(IVA)}</b></div>
          <div className={s.grand}><span>Valor global estimado, com IVA</span><b>{eur(VALOR_GLOBAL)}</b></div>
          <div className={s.opt}><span>Opcional: piscina no pátio (31 m²)</span><b>+ {eur(PISCINA)}</b></div>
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

      {/* COMO COMPRAR: os 15% e os passos numa só secção */}
      <section id="comprar" className={s.split} data-reveal>
        <figure className={s.photo}>
          <Image src="/moradia-t4-em-u/vista-noite.webp" alt="Moradia T4 em U com pátio vista de cima à noite" width={1408} height={1824} sizes="(max-width: 900px) 100vw, 40vw" />
        </figure>
        <div>
          <span className={s.kicker}>Não tens o dinheiro todo? É normal.</span>
          <h2>Começa com 15% e trava o preço da tua casa</h2>
          <p className={s.sub}>Muita gente constrói com crédito à habitação. O banco pede o terreno, o projeto aprovado e o orçamento. Tu trazes o terreno; com os 15% tratamos do resto.</p>
          <ol className={s.steps}>
            <li><b>Conversa</b> Mostras-nos o terreno e o que queres mudar. Fechamos o valor para o teu terreno.</li>
            <li><b>Sinal de 15%</b> {sinal}. O preço da casa fica travado.</li>
            <li><b>Projeto e licenciamento</b> Fazemos a arquitetura, as especialidades e o pedido na câmara.</li>
            <li><b>Banco</b> Com o projeto aprovado e o orçamento, pedes o crédito se precisares.</li>
            <li><b>Obra</b> 20% no arranque e o resto por fases, em 4 a 6 meses.</li>
            <li><b>Chaves</b> Entregamos a casa pronta a morar.</li>
          </ol>
          <a href={WA("Olá! Quero travar o preço da moradia T4 em U com pátio com os 15%. Como funciona?")} className={s.btnMain}>Quero travar o preço com 15%</a>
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
        <p className={s.sub}>Cerca de 24 semanas de obra depois de emitida a licença. O tempo do licenciamento depende da câmara do teu concelho.</p>
        <div className={`${s.glassWide} ${s.ganttPc}`}><Gantt /></div>
        <GanttLista />
      </section>

      {/* FAQ */}
      <section className={s.block} data-reveal>
        <h2>Perguntas que nos fazem sempre</h2>
        <div className={s.faq}>
          {[
            ["O terreno está incluído?", "Não. O valor é da casa, do projeto e do licenciamento. Se ainda não tens terreno, ajudamos-te a avaliar um antes de o comprares."],
            ["Posso mudar a planta?", "Sim. Rodamos a casa conforme a orientação do teu terreno e ajustamos divisões e acabamentos no projeto."],
            ["O preço pode mudar?", "Esta é uma estimativa sobre a planta de estudo. O valor fecha-se na proposta para o teu terreno e, quando pagas o sinal de 15%, fica travado."],
            ["Posso usar crédito à habitação?", "Sim. Com o terreno e o sinal de 15% fazemos o projeto e o licenciamento; com o projeto aprovado e o orçamento pedes o crédito ao banco. A aprovação é decisão do banco."],
            ["A cozinha, os eletrodomésticos e os roupeiros estão incluídos?", "Não. Deixamos a cozinha com as canalizações e os pontos elétricos prontos; os móveis, a bancada, os eletrodomésticos e os roupeiros podem ser acrescentados à proposta."],
            ["A ligação à água, aos esgotos e à luz está incluída?", "Fazemos todas as redes da casa até 5 m de distância, o quadro técnico e a caixa do contador. Se a casa ficar longe da rua, o percurso extra é orçamentado conforme o terreno. A ligação à rede pública é feita e cobrada pelas entidades da tua região (serviços de águas e saneamento, e a distribuidora de eletricidade)."],
            ["E a piscina e os muros?", "A piscina do pátio é opcional e está indicada à parte. Muros e arranjos exteriores dependem do terreno e são orçamentados na proposta."],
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
        <h2>Gostaste da casa? Falamos sobre o teu terreno.</h2>
        <p>Envia-nos a localização ou a caderneta do terreno e respondemos com o que é possível construir lá.</p>
        <a href={WA(MSG)} className={s.btnMain}>Falar no WhatsApp</a>
        <small>OBRASNET · construção em LSF desde 2016 · Alvará IMPIC 94665</small>
      </section>

      {/* LOJA DA CASA (no fim, para não interromper a compra da casa): planta com a mobília e lista por divisão */}
      <section id="mobilia" className={`${s.block} ${s.lojaFim}`} data-reveal>
        <span className={s.kicker}>Extra: a mobília da visita</span>
        <h2>Tudo o que vês na visita pode ser teu</h2>
        <p className={s.lead}>A mobília, os candeeiros, os eletrodomésticos e a decoração da visita são produtos reais, com entrega em Portugal. Toca num móvel na planta para ver o preço, ou abre a lista de cada divisão.</p>
        <div className={s.lojaMapa}><PlantaLoja /></div>
        <div className={s.lojaResumo}>
          <div className={s.glass}><small>Moradia chave na mão + projeto</small><strong>{eur(VALOR_GLOBAL)}</strong><small>com IVA · sem terreno</small></div>
          <div className={s.glass}><small>Mobília e decoração ({PRODUTOS.length} produtos)</small><strong>{eur(TOTAL_MOBILIA)}</strong><small>com IVA · preços de {DATA_PRECOS}</small></div>
          <div className={s.glass}><small>Moradia com mobília</small><strong>{eur(VALOR_GLOBAL + TOTAL_MOBILIA)}</strong><small>construção + projeto + mobília</small></div>
        </div>
        <div className={s.ctas}>
          <a href={WA(MSG_COM)} className={s.btnMain}>Quero a casa com mobília</a>
          <a href={WA(MSG_SEM)} className={s.btnGhost}>Quero a casa sem mobília</a>
          <a href="/moradia-t4-em-u/lista-mobilia-t4-em-u.xlsx" className={s.btnGhost} download>Descarregar a lista (Excel)</a>
        </div>
        {ZONAS.map((z) => (
          <details key={z} className={`${s.glass} ${s.lojaZona}`}>
            <summary>{z} <span>{eur(PRODUTOS.filter((p) => p.zona === z).reduce((t, p) => t + (p.preco ?? 0) * p.qtd, 0))}</span></summary>
            <ul className={s.lojaLista}>
              {PRODUTOS.filter((p) => p.zona === z).map((p) => (
                <li key={p.link}>
                  <span className={s.lojaNome}>{p.qtd > 1 ? `${p.qtd} × ` : ""}{p.nome}</span>
                  <span className={s.lojaPreco}>{p.preco ? eur(p.preco * p.qtd) : "ver na loja"}</span>
                  <a href={p.link} target="_blank" rel="sponsored nofollow noopener" className={s.lojaBtn}>Comprar</a>
                </li>
              ))}
            </ul>
          </details>
        ))}
        <p className={s.lojaNota}>Os produtos são vendidos pela Amazon.es; os preços podem mudar. Na qualidade de Afiliado da Amazon, a OBRASNET obtém receitas pelas compras elegíveis. A mobília não faz parte do contrato de construção. Os carros e as plantas do jardim são ilustrativos.</p>
      </section>
    </main>
  );
}

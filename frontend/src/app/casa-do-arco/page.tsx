import type { Metadata } from "next";
import Image from "next/image";
import s from "./arco.module.css";
import Reveal from "./Reveal";
import WaFixo from "./WaFixo";
import Promessa from "../pacote-tecnico/Promessa";
import Oferta from "../pacote-tecnico/Oferta";
import OrcamentoPdf from "./OrcamentoPdf";
import {
  CAPITULOS, TOTAL_CASA, PROJETO, IVA, VALOR_GLOBAL,
  MARCOS, TAREFAS, SEMANAS, eur, INCLUI, NAO_INCLUI,
} from "./dados";

// Casa do Arco (lote 15 da Rua de Olhão, AUGI 57, Casal de Cambra, Sintra). Planta v4 e cobertura v2 aprovadas a 12/12/2026.
// Orçamento-modelo MOD-ARCO-01 (skill orcamento-lsf-obrasnet, 12/12/2026), como nas outras páginas de venda.
const URL = "https://casaslsf.com/casa-do-arco";
const WA = (msg: string) => `https://wa.me/351930423456?text=${encodeURIComponent(msg)}`;
const MSG = "Olá! Vi a Casa do Arco (duas casas num lote, T2 + T3) e quero a proposta para o meu lote.";

export const metadata: Metadata = {
  title: "Casa do Arco: duas casas num lote (T2 + T3) em LSF, em Casal de Cambra — planta, estrutura e proposta",
  description:
    "Moradia com 2 fogos num lote de 370 m²: T2 no rés-do-chão com jardim e T3 no 1.º andar com entrada própria, portal em arco e telhado de 4 águas. Planta grátis, projeto em DWG editável por 100 € e construção em aço leve pela OBRASNET.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Casa do Arco: vives em baixo, recebes renda de cima",
    description: "T2 com jardim + T3 com entrada própria, num só lote. Planta grátis, DWG por 100 € e proposta de construção em LSF.",
    url: URL,
    images: ["/casa-do-arco/og.jpg"],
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
  ["frente-tarde", "A frente ao fim da tarde"],
  ["portal", "O portal em arco, com as duas entradas"],
  ["frente-noite", "A frente à noite"],
  ["rua-sul", "Vista da rua, do lado sul"],
  ["jardim", "O jardim do T2, a nascente"],
  ["rua-norte", "Vista da rua, do lado norte"],
  ["portal-rua", "O arco visto da rua"],
];

const OBRAS: [string, string][] = [
  ["obra-1", "Moradia de dois pisos, pronta"],
  ["obra-2", "Moradia pronta, vista de drone"],
  ["obra-5", "Estrutura em aço leve de dois pisos"],
  ["obra-6", "Estrutura em aço leve montada"],
  ["obra-3", "Moradia térrea com a fachada fechada"],
  ["obra-4", "Moradia térrea, pronta"],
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
          kicker="Casa do Arco · T2 + T3 num só lote"
          titulo="A planta da Casa do Arco, grátis"
          texto="Duas casas num lote de 370 m²: um T2 com jardim no rés-do-chão e um T3 no 1.º andar, com entrada e escada próprias. Descarrega a planta com as áreas de cada divisão."
          img="/casa-do-arco/planta.webp" w={1200} h={2437}
          alt="Planta da Casa do Arco: T2 no rés-do-chão e T3 no 1.º andar, com as áreas de cada divisão"
          ficheiro="/casa-do-arco/planta-casa-do-arco-obrasnet.jpg" nomeFicheiro="planta-casa-do-arco-obrasnet.jpg"
          botao="Descarregar a planta grátis"
          nota="Planta de estudo, sem revisão de arquiteto · lote 15 da Rua de Olhão, Casal de Cambra (Sintra)"
        />


        <Oferta modelo="casa-do-arco" amostras={[["/pacote-tecnico/casa-do-arco-paineis-rc.webp", "Painéis de parede do rés-do-chão (E03)"], ["/pacote-tecnico/casa-do-arco-laje.webp", "Laje do 1.º andar (E04)"], ["/pacote-tecnico/casa-do-arco-portal.webp", "Viga do portal em arco (E06)"], ["/pacote-tecnico/casa-do-arco-cobertura.webp", "Cobertura de 4 águas (E07)"]]} />
      </div>

      {/* A CASA CONSTRUÍDA PELA OBRASNET: o preço chave na mão, os 15% e o vídeo (no lugar da visita 3D, que ainda não existe) */}
      <section className={s.heroCasa} style={{ paddingTop: 40 }}>
        <div className={s.heroCasaTopo}>
          <div>
            <span className={s.pill}>Casa do Arco · 2 fogos · 236 m² · 2 pisos · em aço leve</span>
            <h2>Duas casas num lote. <em>Também construímos a Casa do Arco para ti.</em></h2>
            <p>Quem tem um lote faz quase sempre uma casa só e fica anos a pagar a prestação sozinho. Aqui o T3 de cima, com entrada própria, ajuda a pagar a casa toda. Construída em aço leve (LSF) pela OBRASNET, com projeto e licenciamento incluídos.</p>
          </div>
          <div className={s.heroPreco}>
            <small>Chave na mão · 2 fogos · com IVA · projeto incluído · sem terreno</small>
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
              <video src="/casa-do-arco/vsl.mp4" poster="/casa-do-arco/vsl-capa.jpg" controls playsInline preload="metadata" />
            </div>
            <div className={s.vslTxt}>
              <span className={s.kicker}>A casa em 1 minuto</span>
              <h2>Vives em baixo. <em>O andar de cima paga a casa.</em></h2>
              <ul>
                <li>O T2 do rés-do-chão, com jardim, fica para ti.</li>
                <li>O T3 de cima tem porta e escada próprias: arrendas, ou ficam os teus pais ao lado.</li>
                <li>Portal em arco de 4,46 m e telhado de 4 águas com beiral: não é mais um caixote.</li>
                <li>Estrutura em aço leve já desenhada peça a peça: 106 painéis de parede, laje e cobertura.</li>
              </ul>
              <div className={s.ctas}>
                <a href="#orcamento" className={s.btnMain}>Ver o orçamento</a>
                <a href="#pacote" className={s.btnGhost}>Projeto em DWG · 100 €</a>
              </div>
            </div>
          </div>
          <div className={`${s.galeria} ${s.galeriaL}`}>
            {GALERIA.map(([f, legenda], i) => (
              <figure key={f}>
                <Image src={`/casa-do-arco/${f}.webp`} alt={`${legenda}. Visualização 3D da Casa do Arco.`} width={1072} height={670} sizes="(max-width: 700px) 86vw, (max-width: 900px) 50vw, 33vw" priority={i < 2} />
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
          ["T2 + T3", "dois fogos independentes, cada um com a sua entrada"],
          ["236 m²", "de construção num lote de 370 m²"],
          ["4 lugares", "de estacionamento dentro do lote"],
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
          <Image src="/casa-do-arco/portal.webp" alt="Portal em arco da Casa do Arco, com as duas entradas" width={1072} height={670} sizes="(max-width: 900px) 100vw, 45vw" />
        </figure>
        <div>
          <span className={s.kicker}>Não é mais um caixote branco</span>
          <h2>Um arco que a rua inteira olha</h2>
          <ul className={s.checks}>
            <li>Portal em arco de 4,46 m, em terracota, com as duas portas de entrada protegidas lá dentro.</li>
            <li>Telhado de 4 águas com beiral de 1,10 m, que faz sombra às janelas no verão.</li>
            <li>Fachada simétrica para a rua; os quartos viram-se para o jardim, longe do barulho.</li>
            <li>Afastamentos laterais de 3,3 m e índice de implantação de 0,32, dentro do alvará do loteamento.</li>
          </ul>
        </div>
      </section>

      {/* DIVISÕES: os dois fogos */}
      <section id="fogos" className={s.split} data-reveal>
        <div>
          <span className={s.kicker}>Uma casa para viver, outra para render</span>
          <h2>Divisão a divisão</h2>
          <div className={s.fogos}>
            <div className={s.glass}>
              <span className={s.pill}>Rés-do-chão</span>
              <h3>T2 com jardim · cerca de 103 m²</h3>
              <p>Para ti. Sai direto para o jardim a nascente.</p>
              <ul>
                <li>Sala e cozinha <b>37,0 m²</b></li>
                <li>Quarto 1 <b>14,3 m²</b></li>
                <li>Quarto 2 <b>13,4 m²</b></li>
                <li>Casa de banho <b>6,9 m²</b></li>
                <li>Lavandaria <b>3,9 m²</b></li>
                <li>Hall e arrumos <b>7,4 m²</b></li>
              </ul>
            </div>
            <div className={s.glass}>
              <span className={s.pill}>1.º andar</span>
              <h3>T3 com entrada própria · cerca de 133 m²</h3>
              <p>Entra pelo portal, com escada só sua. Para arrendar ou para a família.</p>
              <ul>
                <li>Sala e cozinha <b>26,0 m²</b></li>
                <li>Suíte com closet <b>15,2 + 3,4 m²</b></li>
                <li>Quarto 2 <b>14,3 m²</b></li>
                <li>Quarto 3 <b>13,4 m²</b></li>
                <li>2 casas de banho <b>5,0 + 3,2 m²</b></li>
                <li>Lavandaria e rouparia <b>3,6 m²</b></li>
              </ul>
            </div>
          </div>
          <p className={s.note}>Todos os quartos ficam a nascente: acordam com sol e à tarde estão frescos. A planta foi verificada pelo RGEU, compartimento a compartimento. É uma planta de estudo, sem revisão de arquiteto.</p>
        </div>
        <figure className={s.planta}>
          <Image src="/casa-do-arco/planta.webp" alt="Planta da Casa do Arco: T2 no rés-do-chão e T3 no 1.º andar" width={1200} height={2437} sizes="(max-width: 900px) 100vw, 45vw" />
          <figcaption>Planta de estudo · lote 15 da Rua de Olhão · implantação 118,1 m²</figcaption>
          <a href="/casa-do-arco/planta-casa-do-arco-obrasnet.jpg" download="planta-casa-do-arco-obrasnet.jpg" className={`${s.btnGhost} ${s.plantaBaixar}`}>Descarregar a planta</a>
        </figure>
      </section>

      {/* ESTRUTURA LSF */}
      <section id="estrutura" className={s.block} data-reveal>
        <span className={s.kicker}>Desenhada antes de cortar</span>
        <h2>A estrutura em aço leve já está desenhada, peça a peça</h2>
        <p className={s.sub}>Painéis numerados, laje e cobertura, como nas nossas obras reais. É isto que deixa o orçamento fechar linha a linha, sem surpresas.</p>
        <div className={s.etapas}>
          {[
            ["lsf-pn0", "Painéis do rés-do-chão", "52 painéis de parede, montantes a 600 mm"],
            ["lsf-portal", "Laje, 1.º andar e o portal", "23 painéis de laje, 54 painéis de parede e a viga do arco"],
            ["lsf-cobertura", "Cobertura de 4 águas", "pernas, rincões e cumeeira, com o beiral"],
          ].map(([f, t, l]) => (
            <figure key={f}>
              <Image src={`/casa-do-arco/${f}.webp`} alt={`${t}: estrutura LSF da Casa do Arco`} width={1200} height={900} sizes="(max-width: 800px) 50vw, 33vw" />
              <figcaption><b>{t}</b>{l}</figcaption>
            </figure>
          ))}
        </div>
        <ul className={s.checks} style={{ marginTop: "1.4rem" }}>
          <li>Perfis de aço galvanizado com revestimento Z275.</li>
          <li>Estrutura muito mais leve do que a de betão, calculada pelo Eurocódigo 8 para sismos.</li>
          <li>Vida útil da estrutura de mais de 100 anos, e os bancos financiam casas em LSF.</li>
          <li>Obra em 4 a 6 meses depois da licença, contra 14 a 18 meses na construção tradicional.</li>
        </ul>
        <a href={WA("Olá! Quero saber como é a construção em LSF da Casa do Arco.")} className={s.btnGhost}>Tirar dúvidas sobre o LSF</a>
      </section>

      {/* ORÇAMENTO: o total à vista; os capítulos abrem a pedido */}
      <section id="orcamento" className={s.block} data-reveal>
        <span className={s.kicker}>Transparência total</span>
        <h2>O orçamento, sem letras pequenas</h2>
        <p className={s.sub}>Vês o valor global das duas casas e, se quiseres, onde vai cada euro.</p>
        <div className={`${s.totals} ${s.totalsTopo}`}>
          <div><span>Construção das duas casas</span><b>{eur(TOTAL_CASA)}</b></div>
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
          <Image src="/casa-do-arco/frente-noite.webp" alt="Casa do Arco vista da rua à noite" width={1072} height={670} sizes="(max-width: 900px) 100vw, 40vw" />
        </figure>
        <div>
          <span className={s.kicker}>Não tens o dinheiro todo? É normal.</span>
          <h2>Começa com 15% e trava o preço das tuas duas casas</h2>
          <p className={s.sub}>Muita gente constrói com crédito à habitação. O banco pede o terreno, o projeto aprovado e o orçamento. Tu trazes o lote; com os 15% tratamos do resto.</p>
          <ol className={s.steps}>
            <li><b>Conversa</b> Mostras-nos o lote e o que queres mudar. Fechamos o valor para o teu terreno.</li>
            <li><b>Sinal de 15%</b> {sinal}. O preço fica travado.</li>
            <li><b>Projeto e licenciamento</b> Fazemos a arquitetura, as especialidades e o pedido na câmara.</li>
            <li><b>Banco</b> Com o projeto aprovado e o orçamento, pedes o crédito se precisares.</li>
            <li><b>Obra</b> 20% no arranque e o resto por fases, em cerca de 6 meses.</li>
            <li><b>Chaves</b> Entregamos as duas casas prontas a morar.</li>
          </ol>
          <a href={WA("Olá! Quero travar o preço da Casa do Arco com os 15%. Como funciona?")} className={s.btnMain}>Quero travar o preço com 15%</a>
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
            ["O terreno está incluído?", "Não. A Casa do Arco foi desenhada para o lote 15 da Rua de Olhão, em Casal de Cambra. Se tens um lote parecido, adaptamos a casa a ele; se ainda não tens, ajudamos-te a avaliar um antes de o comprares."],
            ["Posso arrendar o andar de cima?", "A casa tem dois fogos independentes, cada um com a sua entrada. O que podes fazer com cada fogo (arrendar, vender, registar em separado) depende do licenciamento e do alvará do teu lote: confirmamos isso contigo no projeto."],
            ["Esta casa serve em qualquer lote?", "Precisa de um lote onde o alvará ou o PDM deixe fazer dois pisos e dois fogos. Os afastamentos e a área que se pode ocupar mudam de câmara para câmara e de loteamento para loteamento."],
            ["O preço pode mudar?", "Este é um orçamento-modelo sobre a planta de estudo. O valor fecha-se na proposta para o teu lote e, quando pagas o sinal de 15%, fica travado."],
            ["A cozinha, os eletrodomésticos e os roupeiros estão incluídos?", "Não. Deixamos as duas cozinhas com as canalizações e os pontos elétricos prontos; os móveis, as bancadas, os eletrodomésticos e os roupeiros podem ser acrescentados à proposta."],
            ["O que é o projeto em DWG por 100 €?", "São os desenhos da casa e da estrutura em ficheiro editável, para o teu arquiteto adaptar ao teu terreno. Não é um projeto licenciado nem assinado. Se depois construíres connosco, o projeto completo e o licenciamento fazem parte da proposta."],
            ["Posso usar crédito à habitação?", "Sim. Com o lote e o sinal de 15% fazemos o projeto e o licenciamento; com o projeto aprovado e o orçamento pedes o crédito ao banco. A aprovação é decisão do banco."],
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
        <h2>Tens lote? Pede a proposta da Casa do Arco.</h2>
        <p>Envia-nos a localização ou a caderneta do lote e respondemos com o que é possível construir lá.</p>
        <a href={WA(MSG)} className={s.btnMain}>Falar no WhatsApp</a>
        <small>OBRASNET · construção em LSF desde 2016 · Alvará IMPIC 94665</small>
      </section>
    </main>
  );
}

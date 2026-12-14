import type { Metadata } from "next";
import Image from "next/image";
import s from "./casac.module.css";
import Reveal from "./Reveal";
import WaFixo from "./WaFixo";
import Promessa from "../pacote-tecnico/Promessa";
import Oferta from "../pacote-tecnico/Oferta";
import OrcamentoPdf from "./OrcamentoPdf";
import {
  CAPITULOS, TOTAL_CASA, PROJETO, IVA, VALOR_GLOBAL,
  MARCOS, TAREFAS, SEMANAS, eur, INCLUI, NAO_INCLUI,
} from "./dados";

// Casa em C (Viral 10D, planta 6): moradia T4 isolada de 2 pisos, lote-tipo de 15 × 25 m. Planta verificada a 10/12/2026 (51 regras, 0 falhas).
// Orçamento-modelo MOD-CASAC-01 (skill orcamento-lsf-obrasnet, 14/12/2026), como nas outras páginas de venda.
const URL = "https://casaslsf.com/casa-em-c";
const WA = (msg: string) => `https://wa.me/351930423456?text=${encodeURIComponent(msg)}`;
const MSG = "Olá! Vi a Casa em C (T4 isolada com pátio) e quero a proposta para o meu lote.";

export const metadata: Metadata = {
  title: "Casa em C: moradia T4 isolada com pátio, num lote de 15 × 25 m — planta grátis, DWG e proposta",
  description:
    "Moradia T4 isolada de 2 pisos à volta de um pátio: sala a sul, 3,25 m livres de cada lado e nenhuma janela de quarto ou de sala virada ao vizinho. Planta grátis, projeto em DWG editável por 100 € e construção em aço leve pela OBRASNET.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Casa em C: a moradia isolada que resolve o sol, o vizinho e o espaço",
    description: "T4 de 2 pisos com pátio e terraço, num lote de 15 × 25 m. Planta grátis, DWG por 100 € e proposta de construção.",
    url: URL,
    images: ["/casa-em-c/og.jpg"],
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
  ["rua-dia", "Da rua, de dia"],
  ["jardim", "A sala aberta para o jardim, a sul"],
  ["patio", "O pátio, no centro da casa"],
  ["rua-noite", "Da rua, à noite"],
  ["de-cima", "Vista de cima: o C à volta do pátio"],
  ["planta3d-piso0", "O piso de baixo, visto de cima"],
  ["planta3d-piso1", "O piso de cima e o terraço"],
  ["de-cima-jardim", "De cima, pelo jardim"],
  ["rua-2", "Da rua, do outro lado"],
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
          kicker="Casa em C · T4 isolada · lote de 15 × 25 m"
          titulo="A planta da Casa em C, grátis"
          texto="Moradia T4 isolada de dois pisos à volta de um pátio: sala virada a sul, 3,25 m livres de cada lado e nenhuma janela de quarto ou de sala virada ao vizinho. Descarrega a planta com as áreas de cada divisão."
          img="/casa-em-c/planta.webp" w={1200} h={1384}
          alt="Planta da Casa em C: piso 0 com entrada, escritório, sala e cozinha, e piso 1 com 3 quartos e terraço, com as áreas de cada divisão"
          ficheiro="/casa-em-c/planta-casa-em-c-obrasnet.jpg" nomeFicheiro="planta-casa-em-c-obrasnet.jpg"
          botao="Descarregar a planta grátis"
          nota="Planta de estudo, sem revisão de arquiteto · os afastamentos e a área de implantação mudam de câmara para câmara"
        />

        <Oferta modelo="casa-em-c" amostras={[["/pacote-tecnico/casa-em-c-planta-piso-0.webp", "Planta do piso 0, com cotas (A01)"], ["/pacote-tecnico/casa-em-c-planta-piso-1.webp", "Planta do piso 1 e terraço (A02)"], ["/pacote-tecnico/casa-em-c-alcados.webp", "Alçados norte e sul (A05)"], ["/pacote-tecnico/casa-em-c-cortes.webp", "Cortes A-A e B-B (A07)"]]} />
      </div>

      {/* A CASA CONSTRUÍDA PELA OBRASNET: o preço chave na mão, os 15% e o vídeo */}
      <section className={s.heroCasa} style={{ paddingTop: 40 }}>
        <div className={s.heroCasaTopo}>
          <div>
            <span className={s.pill}>Casa em C · T4 · 172 m² · 2 pisos · em aço leve</span>
            <h2>O sol, o vizinho e o espaço, resolvidos. <em>Também construímos a Casa em C para ti.</em></h2>
            <p>Num lote de moradia isolada, as janelas acabam quase sempre viradas para o muro do vizinho. Aqui a casa dobra-se à volta de um pátio: a sala recebe luz dos dois lados e ninguém vê para dentro. Construída em aço leve (LSF) pela OBRASNET, com projeto e licenciamento incluídos.</p>
          </div>
          <div className={s.heroPreco}>
            <small>Chave na mão · T4 · com IVA · projeto incluído · sem terreno</small>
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
              <video src="/casa-em-c/vsl.mp4" poster="/casa-em-c/vsl-capa.jpg" controls playsInline preload="metadata" />
            </div>
            <div className={s.vslTxt}>
              <span className={s.kicker}>A casa em 1 minuto</span>
              <h2>Sala ao sol, pátio ao centro. <em>Ninguém a ver para dentro.</em></h2>
              <ul>
                <li>A sala abre a sul para o jardim e, do outro lado, para o pátio: luz dos dois lados e ventilação cruzada.</li>
                <li>No verão a pala faz sombra ao vidro; no inverno o sol entra e aquece a sala.</li>
                <li>3,25 m de cada lado e nenhuma janela de quarto ou de sala virada ao vizinho.</li>
                <li>Em baixo, um escritório que dá 4.º quarto e uma casa de banho adaptável. Em cima, 3 quartos e um terraço.</li>
              </ul>
              <div className={s.ctas}>
                <a href="#orcamento" className={s.btnMain}>Ver o orçamento</a>
                <a href="#pacote" className={s.btnGhost}>Projeto em DWG · 100 €</a>
              </div>
            </div>
          </div>
          <div className={s.galeria}>
            {GALERIA.map(([f, legenda], i) => (
              <figure key={f}>
                <Image src={`/casa-em-c/${f}.webp`} alt={`${legenda}. Visualização 3D da Casa em C.`} width={1080} height={1920} sizes="(max-width: 700px) 64vw, (max-width: 900px) 33vw, 20vw" priority={i < 2} />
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
          ["T4", "3 quartos em cima e um escritório em baixo que dá 4.º quarto"],
          ["172 m²", "de construção num lote de 15 × 25 m"],
          ["3,25 m", "livres de cada lado, sem janelas de quartos viradas ao vizinho"],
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
          <Image src="/casa-em-c/patio.webp" alt="Pátio da Casa em C, com a galeria envidraçada e a oliveira" width={1080} height={1920} sizes="(max-width: 900px) 100vw, 45vw" />
        </figure>
        <div>
          <span className={s.kicker}>Porque é que a casa tem a forma de um C</span>
          <h2>Três problemas da moradia isolada, resolvidos na planta</h2>
          <ul className={s.checks}>
            <li><b>O sol.</b> A sala abre a sul, para o jardim, e do outro lado para o pátio. A pala faz sombra no verão e deixa o sol entrar no inverno.</li>
            <li><b>O vizinho.</b> 3,25 m de cada lado e nenhuma janela de quarto ou de sala virada ao vizinho. As únicas janelas de lado ficam no pátio, a mais de 7 m do muro.</li>
            <li><b>O espaço.</b> 172 m² de construção com menos de 30% de implantação: sobra jardim à frente, atrás e dos dois lados.</li>
            <li><b>O bónus.</b> O telhado da frente é um terraço, com saída pelo piso de cima.</li>
          </ul>
        </div>
      </section>

      {/* DIVISÕES: os dois pisos */}
      <section id="fogos" className={s.split} data-reveal>
        <div>
          <span className={s.kicker}>Uma casa para a família toda</span>
          <h2>Divisão a divisão</h2>
          <div className={s.fogos}>
            <div className={s.glass}>
              <span className={s.pill}>Piso 0</span>
              <h3>Entrada, sala e escritório · 94 m² úteis</h3>
              <p>A vida do dia a dia toda num piso, virada ao jardim e ao pátio.</p>
              <ul>
                <li>Sala, jantar e cozinha <b>40,0 m²</b></li>
                <li>Escritório (dá 4.º quarto) <b>9,6 m²</b></li>
                <li>Casa de banho adaptável <b>4,6 m²</b></li>
                <li>Lavandaria <b>5,9 m²</b></li>
                <li>Entrada e hall <b>13,1 + 8,9 m²</b></li>
                <li>Galeria para o pátio <b>5,0 m²</b></li>
              </ul>
            </div>
            <div className={s.glass}>
              <span className={s.pill}>Piso 1</span>
              <h3>3 quartos e terraço · 49 m² úteis</h3>
              <p>Os dois quartos maiores a sul; o terceiro apanha o sol da manhã pelo pátio.</p>
              <ul>
                <li>Quarto de casal <b>14,0 m²</b></li>
                <li>Quarto 2 <b>13,6 m²</b></li>
                <li>Quarto 3 <b>11,0 m²</b></li>
                <li>Casa de banho <b>3,2 m²</b></li>
                <li>Corredor <b>7,6 m²</b></li>
                <li>Terraço sobre a entrada <b>46,8 m²</b></li>
              </ul>
            </div>
          </div>
          <p className={s.note}>A planta foi verificada pelo RGEU, compartimento a compartimento: 51 regras conferidas, 0 falhas. É uma planta de estudo, sem revisão de arquiteto. No Brasil o sol do meio-dia está a norte: vira-se a planta ao contrário.</p>
        </div>
        <figure className={s.planta}>
          <Image src="/casa-em-c/planta.webp" alt="Planta da Casa em C: piso 0 e piso 1" width={1200} height={1384} sizes="(max-width: 900px) 100vw, 45vw" />
          <figcaption>Planta de estudo · lote de 15 × 25 m · implantação 111,5 m² (29,7%)</figcaption>
          <a href="/casa-em-c/planta-casa-em-c-obrasnet.jpg" download="planta-casa-em-c-obrasnet.jpg" className={`${s.btnGhost} ${s.plantaBaixar}`}>Descarregar a planta</a>
        </figure>
      </section>

      {/* CONSTRUÇÃO EM AÇO LEVE */}
      <section id="estrutura" className={s.split} data-reveal>
        <figure className={s.photo}>
          <Image src="/casa-em-c/jardim.webp" alt="Casa em C vista do jardim, com a sala aberta a sul" width={1080} height={1920} sizes="(max-width: 900px) 100vw, 45vw" />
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
          <a href={WA("Olá! Quero saber como é a construção em LSF da Casa em C.")} className={s.btnGhost}>Tirar dúvidas sobre o LSF</a>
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
          <Image src="/casa-em-c/rua-noite.webp" alt="Casa em C vista da rua à noite" width={1080} height={1920} sizes="(max-width: 900px) 100vw, 40vw" style={{ objectPosition: "50% 72%" }} />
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
          <a href={WA("Olá! Quero travar o preço da Casa em C com os 15%. Como funciona?")} className={s.btnMain}>Quero travar o preço com 15%</a>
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
            ["O terreno está incluído?", "Não. A Casa em C foi desenhada para um lote de moradia isolada com 15 × 25 m. Se tens um lote parecido, adaptamos a casa a ele; se ainda não tens, ajudamos-te a avaliar um antes de o comprares."],
            ["Esta casa serve no meu lote?", "Precisa de cerca de 15 m de frente e de um lote onde o PDM ou o alvará deixe fazer dois pisos. Os afastamentos e a área que se pode ocupar mudam de câmara para câmara e de loteamento para loteamento: confirmamos isso contigo antes de avançar."],
            ["E se a rua do meu lote não ficar a norte?", "A planta foi pensada com a rua a norte e o jardim a sul. Com outra orientação, rodamos ou espelhamos a casa no projeto, para a sala e os quartos continuarem a receber sol."],
            ["O preço pode mudar?", "Este é um orçamento-modelo sobre a planta de estudo. O valor fecha-se na proposta para o teu lote e, quando pagas o sinal de 15%, fica travado."],
            ["O terraço está incluído?", "A laje do terraço e o deck estão no valor. A guarda em vidro, a impermeabilização do terraço, a claraboia e as palas são orçamentadas na tua proposta, conforme a solução que escolheres."],
            ["A cozinha, os eletrodomésticos e os roupeiros estão incluídos?", "Não. Deixamos a cozinha com as canalizações e os pontos elétricos prontos; os móveis, a bancada, os eletrodomésticos e os roupeiros podem ser acrescentados à proposta."],
            ["O que é o projeto em DWG por 100 €?", "São os desenhos da casa em ficheiro editável, para o teu arquiteto adaptar ao teu terreno. Não é um projeto licenciado nem assinado. Se depois construíres connosco, o projeto completo e o licenciamento fazem parte da proposta."],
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
        <h2>Tens lote? Pede a proposta da Casa em C.</h2>
        <p>Envia-nos a localização ou a caderneta do lote e respondemos com o que é possível construir lá.</p>
        <a href={WA(MSG)} className={s.btnMain}>Falar no WhatsApp</a>
        <small>OBRASNET · construção em LSF desde 2016 · Alvará IMPIC 94665</small>
      </section>
    </main>
  );
}

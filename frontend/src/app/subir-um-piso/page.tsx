import type { Metadata } from "next";
import Image from "next/image";
import s from "./piso.module.css";
import Reveal from "./Reveal";
import {
  CAPITULOS, TOTAL_PISO, PROJETO, IVA, VALOR_PISO, CAPITULOS_P0, TOTAL_P0, VALOR_P0, VALOR_TUDO,
  MARCOS, TAREFAS, SEMANAS, curvaS, eur, INCLUI, NAO_INCLUI,
} from "./dados";

const URL = "https://casaslsf.com/subir-um-piso";
const WA = (msg: string) => `https://wa.me/351930423456?text=${encodeURIComponent(msg)}`;
const MSG = "Olá! Vi no Instagram a casa que sobe um piso em aço leve e quero saber se a minha casa pode subir.";

export const metadata: Metadata = {
  title: "Subir um piso em aço leve (LSF) — de T2 a T4 sem mudar de casa",
  description:
    "O exemplo do @obras_net: uma moradia térrea T2 ganha um piso novo em aço leve e passa a T4. Plantas dos dois pisos, orçamento por capítulos, marcos de pagamento e cronograma. Projeto e licenciamento incluídos.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Subir um piso em aço leve — de T2 a T4 sem mudar de casa",
    description: "Plantas, orçamento detalhado, marcos de pagamento e cronograma. Ampliação em aço leve pela OBRASNET.",
    url: URL,
    images: ["/subir-um-piso/vista-dia.webp"],
    type: "website",
  },
};

const pct = (v: number) => (v / TOTAL_PISO) * 100;

function Gantt() {
  const W = 900, rowH = 34, left = 210, top = 30;
  const H = top + TAREFAS.length * rowH + 20;
  const wx = (w: number) => left + ((w - 1) / SEMANAS) * (W - left - 70);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={s.svg} role="img" aria-label="Cronograma estimado do piso novo em 20 semanas">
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
      {[0, 4, 8, 12, 16, 20].map((w) => (
        <text key={w} x={x(w)} y={H - 14} textAnchor="middle" className={s.axis}>{w === 0 ? "início" : `S${w}`}</text>
      ))}
      <path d={area} fill="url(#gS)" />
      <path d={d} className={s.curve} />
      {[5, 10, 15].map((w) => (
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
  const maior0 = Math.max(...CAPITULOS_P0.map((c) => c.valor));
  return (
    <main className={s.page}>
      <Reveal />

      {/* HERO */}
      <section className={s.hero}>
        <Image src="/subir-um-piso/vista-dia.webp" alt="Moradia de dois pisos vista da rua: base cinzenta escura, piso novo branco de cobertura plana, ripado de madeira e vidro da escada" fill priority className={`${s.heroImg} ${s.heroDesk}`} sizes="60vw" quality={88} />
        <Image src="/subir-um-piso/vista-dia.webp" alt="" fill priority className={`${s.heroImg} ${s.heroMob}`} sizes="100vw" quality={90} />
        <div className={s.heroShade} />
        <div className={s.heroCard}>
          <span className={s.pill}>A casa do vídeo do @obras_net</span>
          <h1>Sobe um piso. <em>Um T4 sem mudar de casa.</em></h1>
          <p className={s.lead}>A tua moradia térrea ganha um piso novo em aço leve (LSF): quatro quartos em cima e, em baixo, uma sala de 44 m² aberta para o jardim. Sem perder um metro de terreno. Feito pela OBRASNET, com projeto e licenciamento incluídos.</p>
          <div className={s.price}>
            <small>Piso novo completo, valor estimado neste exemplo</small>
            <strong>{eur(VALOR_PISO)}</strong>
            <small>com IVA · inclui projeto e licenciamento</small>
            <span className={s.start}>Opção: remodelar o piso 0 por mais <b>{eur(VALOR_P0)}</b></span>
          </div>
          <div className={s.ctas}>
            <a href={WA(MSG)} className={s.btnMain}>Quero saber se a minha casa pode subir</a>
            <a href="#orcamento" className={s.btnGhost}>Ver o orçamento detalhado</a>
          </div>
        </div>
      </section>

      {/* NÚMEROS */}
      <section className={s.stats} data-reveal>
        {[
          ["T2 → T4", "quatro quartos no piso novo"],
          ["96 m²", "de piso novo em aço leve"],
          ["44 m²", "de sala em baixo, aberta para o jardim"],
          ["0 m²", "de jardim perdido: a casa ocupa o mesmo"],
        ].map(([a, b]) => (
          <div key={a} className={s.glass}><b>{a}</b><span>{b}</span></div>
        ))}
      </section>

      {/* ANTES / DURANTE / DEPOIS */}
      <section className={s.block} data-reveal>
        <span className={s.kicker}>A mesma casa, o mesmo terreno</span>
        <h2>Da casa térrea ao T4, em três momentos</h2>
        <div className={s.trio}>
          <figure><Image src="/subir-um-piso/antes.webp" alt="Moradia térrea antiga com telhado de telha, vista da rua" width={1080} height={1920} sizes="(max-width: 900px) 100vw, 33vw" /><figcaption><b>Hoje</b> Moradia térrea T2 de 90 m²</figcaption></figure>
          <figure><Image src="/subir-um-piso/estrutura-lsf.webp" alt="Estrutura em aço leve do piso novo montada sobre a casa térrea" width={1080} height={1920} sizes="(max-width: 900px) 100vw, 33vw" /><figcaption><b>A subir</b> Piso novo em aço leve sobre as paredes que já existem</figcaption></figure>
          <figure><Image src="/subir-um-piso/vista-dia.webp" alt="A mesma casa já com dois pisos e acabamento moderno" width={1080} height={1920} sizes="(max-width: 900px) 100vw, 33vw" /><figcaption><b>Depois</b> T4 de dois pisos, com cobertura plana</figcaption></figure>
        </div>
        <p className={s.note}>Imagens de estudo feitas a partir da maquete 3D deste exemplo. A tua casa é medida e desenhada no projeto.</p>
      </section>

      {/* PISO 0 */}
      <section className={s.split} data-reveal>
        <div>
          <span className={s.kicker}>Em baixo</span>
          <h2>Onde eram os quartos, passa a ser sala</h2>
          <ul className={s.rules}>
            <li><i style={{ background: "#fde68a" }} /><span><b>Sala, jantar e cozinha a sul, com 44 m².</b> Duas portas de vidro abrem para o deck e para o jardim.</span></li>
            <li><i style={{ background: "#fca5a5" }} /><span><b>O piso de cima avança 60 cm.</b> Faz de pala: dá sombra ao vidro da sala no verão.</span></li>
            <li><i style={{ background: "#ddd6fe" }} /><span><b>Escritório e casa de banho completa no piso da entrada.</b> Se um dia for preciso, o escritório passa a quarto, sem escadas.</span></li>
            <li><i style={{ background: "#d1d5db" }} /><span><b>Escada de dois lanços com vidro para a rua.</b> Sobe-se com luz natural.</span></li>
          </ul>
          <p className={s.note}>Cada casa é diferente. No projeto adaptamos a planta à tua casa, à orientação do terreno e ao que a câmara permite.</p>
        </div>
        <figure className={s.planta}>
          <Image src="/subir-um-piso/planta-piso0.webp" alt="Planta do piso 0: sala, jantar e cozinha com 44 m², escritório, escada, hall, casa de banho e lavandaria" width={1200} height={2133} sizes="(max-width: 900px) 100vw, 45vw" />
          <figcaption>Planta de estudo · piso 0 · casa existente de 10 × 9 m num lote de referência de 18 × 32 m</figcaption>
        </figure>
      </section>

      {/* PISO 1 */}
      <section className={s.split} data-reveal>
        <figure className={s.planta}>
          <Image src="/subir-um-piso/planta-piso1.webp" alt="Planta do piso novo: quatro quartos, casa de banho e corredor com janela nas duas pontas" width={1200} height={2133} sizes="(max-width: 900px) 100vw, 45vw" />
          <figcaption>Planta de estudo · piso novo de 10 × 9,6 m em aço leve</figcaption>
        </figure>
        <div>
          <span className={s.kicker}>Em cima</span>
          <h2>Os quartos vão todos para o piso novo</h2>
          <ul className={s.rules}>
            <li><i style={{ background: "#bfdbfe" }} /><span><b>Quatro quartos.</b> Dois a sul com porta de vidro, e dois com janela a nascente, para acordar com sol.</span></li>
            <li><i style={{ background: "#a7f3d0" }} /><span><b>Casa de banho com janela.</b> Com base de duche e espaço para banheira.</span></li>
            <li><i style={{ background: "#e5e7eb" }} /><span><b>Corredor de 1,20 m com janela nas duas pontas.</b> Nenhum quarto virado a poente.</span></li>
          </ul>
          <div className={s.rooms} style={{ marginTop: "1.4rem", gridTemplateColumns: "1fr 1fr" }}>
            {[
              ["Quarto 1", "14,7 m²", "A sul e a nascente"],
              ["Quarto 2", "13,1 m²", "A sul"],
              ["Quarto 3", "9,7 m²", "A nascente"],
              ["Quarto 4", "15,5 m²", "Janela grande para a rua"],
            ].map(([n, a, t]) => (
              <div key={n} className={s.glass}><span className={s.roomA}>{a}</span><b>{n}</b><small>{t}</small></div>
            ))}
          </div>
        </div>
      </section>

      {/* JARDIM E SALA */}
      <section className={s.block} data-reveal>
        <span className={s.kicker}>O jardim fica igual</span>
        <h2>A casa cresce para cima, não para o terreno</h2>
        <div className={s.duo}>
          <figure><Image src="/subir-um-piso/jardim.webp" alt="A casa vista do jardim, com a sala aberta para o deck" width={1080} height={1920} sizes="(max-width: 900px) 100vw, 45vw" /></figure>
          <figure><Image src="/subir-um-piso/sala.webp" alt="Sala, jantar e cozinha num só espaço, com portas de vidro para o jardim" width={920} height={1380} sizes="(max-width: 900px) 100vw, 45vw" /></figure>
        </div>
      </section>

      {/* ANTES DE DESENHAR */}
      <section className={s.block} data-reveal>
        <span className={s.kicker}>Antes de desenhar, confirmamos</span>
        <h2>Nem todas as casas podem subir. Vemos a tua primeiro.</h2>
        <div className={s.path}>
          {[
            ["1", "O que a câmara permite", "Subir um piso precisa de projeto e de licença ou comunicação prévia. O PDM diz se a tua rua permite."],
            ["2", "O que a casa aguenta", "Verificamos as paredes, a estrutura e as fundações da casa que já existe."],
            ["3", "O peso do piso novo", "A estrutura em aço leve é cerca de 5 vezes mais leve do que a alvenaria de betão."],
            ["4", "A proposta", "Só depois fechamos o valor para a tua casa, com tudo o que a vistoria pedir."],
          ].map(([n, t, x]) => (
            <div key={n} className={s.pathStep}><span>{n}</span><b>{t}</b><small>{x}</small></div>
          ))}
        </div>
        <p className={s.note}>Com mais área, o valor da casa nas Finanças é atualizado e o IMI pode subir.</p>
      </section>

      {/* ORÇAMENTO */}
      <section id="orcamento" className={s.block} data-reveal>
        <span className={s.kicker}>Transparência total</span>
        <h2>O orçamento do piso novo, capítulo a capítulo</h2>
        <p className={s.sub}>Sem letras pequenas: vês onde vai cada euro do piso novo deste exemplo.</p>
        <div className={s.table}>
          {CAPITULOS.map((c) => (
            <div key={c.n} className={s.row}>
              <div className={s.rowTop}>
                <b>{c.nome}</b>
                <span>{eur(c.valor)}</span>
              </div>
              <div className={s.track}><div className={s.fill} style={{ width: `${(c.valor / maior) * 100}%` }} /></div>
              <small>{c.inclui} · {pct(c.valor).toFixed(1).replace(".", ",")}% do piso novo</small>
            </div>
          ))}
        </div>
        <div className={s.totals}>
          <div><span>Construção do piso novo</span><b>{eur(TOTAL_PISO)}</b></div>
          <div><span>Projeto de arquitetura, especialidades e licenciamento</span><b>{eur(PROJETO)}</b></div>
          <div><span>IVA</span><b>{eur(IVA)}</b></div>
          <div className={s.grand}><span>Piso novo completo, valor estimado com IVA</span><b>{eur(VALOR_PISO)}</b></div>
        </div>

        <h3 className={s.h3}>Opção: remodelar também o piso 0</h3>
        <p className={s.sub}>Para a sala de 44 m², a fachada nova e as janelas novas em baixo, como no vídeo.</p>
        <div className={s.table}>
          {CAPITULOS_P0.map((c) => (
            <div key={c.n} className={s.row}>
              <div className={s.rowTop}>
                <b>{c.nome}</b>
                <span>{eur(c.valor)}</span>
              </div>
              <div className={s.track}><div className={s.fill} style={{ width: `${(c.valor / maior0) * 100}%` }} /></div>
              <small>{c.inclui}</small>
            </div>
          ))}
        </div>
        <div className={s.totals}>
          <div><span>Remodelação do piso 0, sem IVA</span><b>{eur(TOTAL_P0)}</b></div>
          <div className={s.opt}><span>Remodelação do piso 0, com IVA</span><b>{eur(VALOR_P0)}</b></div>
          <div className={s.grand}><span>Piso novo + piso 0 remodelado, valor estimado com IVA</span><b>{eur(VALOR_TUDO)}</b></div>
        </div>
        <p className={s.note}>Estimativa feita sobre a planta de estudo deste exemplo, sem medir nenhuma casa real. O valor da tua obra fecha-se na proposta, depois da vistoria: depende do estado da casa que já existe (reforços, telhado a remover, demolições) e dos acabamentos escolhidos.</p>
      </section>

      {/* INCLUI */}
      <section className={s.block} data-reveal>
        <span className={s.kicker}>Sem surpresas</span>
        <h2>O que está incluído no piso novo e o que não está</h2>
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

      {/* LSF */}
      <section className={s.split} data-reveal>
        <figure className={s.photo}>
          <Image src="/subir-um-piso/estrutura-lsf.webp" alt="Estrutura em aço leve LSF do piso novo sobre a casa térrea" width={1080} height={1920} sizes="(max-width: 900px) 100vw, 40vw" />
        </figure>
        <div>
          <span className={s.kicker}>Porque em aço leve</span>
          <h2>Menos peso em cima da casa que já tens</h2>
          <ul className={s.checks}>
            <li>Perfis de aço galvanizado com revestimento Z275, calculados para cada obra.</li>
            <li>Estrutura cerca de 5 vezes mais leve do que alvenaria de betão, calculada pelo Eurocódigo 8 para sismos.</li>
            <li>Fachada com isolamento contínuo pelo exterior (ETICS) e lã mineral nas paredes.</li>
            <li>Obra seca: o piso novo é montado e aparafusado sobre as paredes que já existem.</li>
          </ul>
          <a href={WA("Olá! Quero saber como é subir um piso em aço leve (LSF) na minha casa.")} className={s.btnGhost}>Tirar dúvidas sobre o LSF</a>
        </div>
      </section>

      {/* 15% */}
      <section className={s.block} data-reveal>
        <span className={s.kicker}>Como começar</span>
        <h2>Começa com 15% e trava o preço da tua obra</h2>
        <p className={s.sub}>Primeiro vemos a tua casa e fechamos a proposta. Com o sinal de 15% travamos o preço e tratamos do projeto e do licenciamento.</p>
        <div className={s.path}>
          {[
            ["1", "Mostras-nos a casa", "Fotos, localização e, se tiveres, as plantas antigas."],
            ["2", "Vistoria e proposta", "Confirmamos o que a casa aguenta e fechamos o valor."],
            ["3", "Pagas 15% de sinal", "O preço da obra fica travado."],
            ["4", "Projeto e licenciamento", "Fazemos a arquitetura, as especialidades e o pedido na câmara."],
            ["5", "Arranca a obra", "Pagas 20% no início e o resto por fases, à medida que o piso cresce."],
          ].map(([n, t, x]) => (
            <div key={n} className={s.pathStep}><span>{n}</span><b>{t}</b><small>{x}</small></div>
          ))}
        </div>
        <div className={s.ctas} style={{ marginTop: "1.6rem" }}>
          <a href={WA("Olá! Quero subir um piso na minha casa. Como funciona a vistoria e o sinal de 15%?")} className={s.btnMain}>Quero uma proposta para a minha casa</a>
        </div>
      </section>

      {/* MARCOS */}
      <section className={s.block} data-reveal>
        <span className={s.kicker}>Pagas à medida que vês a obra avançar</span>
        <h2>Marcos de pagamento</h2>
        <p className={s.sub}>Valores calculados sobre o piso novo deste exemplo. Na tua proposta, as percentagens aplicam-se ao valor da tua obra.</p>
        <div className={s.marcos}>
          {MARCOS.map((m, i) => (
            <div key={m.titulo} className={s.marco} style={{ animationDelay: `${i * 90}ms` }}>
              <div className={s.marcoPct}>{m.pct}%</div>
              <div>
                <b>{i + 1}. {m.titulo}</b>
                <p>{m.texto}</p>
                <small>{eur((VALOR_PISO * m.pct) / 100)}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CRONOGRAMA */}
      <section className={s.block} data-reveal>
        <span className={s.kicker}>Da licença à entrega</span>
        <h2>Cronograma estimado do piso novo</h2>
        <p className={s.sub}>Cerca de 20 semanas de obra depois de emitida a licença, neste exemplo. O prazo da tua obra fica escrito na proposta; o tempo do licenciamento depende da câmara do teu concelho.</p>
        <div className={s.glassWide}><Gantt /></div>
      </section>

      <section className={s.block} data-reveal>
        <span className={s.kicker}>Curva S</span>
        <h2>Como avança o investimento</h2>
        <p className={s.sub}>Percentagem acumulada do valor do piso novo, semana a semana. O ritmo acelera na estrutura e nas redes e abranda nos acabamentos.</p>
        <div className={s.glassWide}><CurvaS /></div>
      </section>

      {/* VISTA */}
      <section className={s.split} data-reveal>
        <figure className={s.photo}>
          <Image src="/subir-um-piso/vista-noite.webp" alt="A casa de dois pisos ao anoitecer, com as janelas iluminadas" width={1080} height={1920} sizes="(max-width: 900px) 100vw, 40vw" />
        </figure>
        <div>
          <span className={s.kicker}>Como avançar</span>
          <h2>Seis passos até ao piso novo</h2>
          <ol className={s.steps}>
            <li><b>Conversa</b> Mostras-nos a casa e dizes o que precisas.</li>
            <li><b>Vistoria</b> Vemos o que a casa aguenta e o que a câmara permite.</li>
            <li><b>Proposta</b> Fechamos o valor para a tua casa.</li>
            <li><b>Sinal de 15%</b> Travamos o preço e começamos o projeto e o licenciamento.</li>
            <li><b>Obra</b> 20% no arranque e o resto por fases.</li>
            <li><b>Entrega</b> O piso novo pronto a usar.</li>
          </ol>
          <a href={WA(MSG)} className={s.btnMain}>Começar pelo passo 1</a>
        </div>
      </section>

      {/* FAQ */}
      <section className={s.block} data-reveal>
        <h2>Perguntas que nos fazem sempre</h2>
        <div className={s.faq}>
          {[
            ["A minha casa aguenta um piso em cima?", "Só a vistoria responde. Antes de desenhar, verificamos as paredes, a estrutura e as fundações. Se for preciso reforço, entra na proposta."],
            ["Preciso de licença?", "Sim. Subir um piso precisa sempre de projeto e de licença ou comunicação prévia na câmara, e o PDM diz se a tua rua permite. O projeto e o licenciamento estão incluídos."],
            ["O preço pode mudar?", "Esta é uma estimativa sobre um exemplo. O valor fecha-se na proposta para a tua casa, depois da vistoria, e fica travado quando pagas o sinal de 15%."],
            ["O piso 0 tem de ser remodelado?", "Não. Podes fazer só o piso novo. A remodelação do piso 0 é uma opção, para ganhares a sala grande e a fachada nova em baixo."],
            ["O IMI sobe?", "Com mais área, o valor da casa nas Finanças é atualizado e o IMI pode subir."],
            ["Posso mudar a planta?", "Sim. A planta do vídeo é um estudo. No projeto desenhamos o piso novo para a tua casa e para a tua família."],
            ["A cozinha e os roupeiros estão incluídos?", "Não. Os móveis de cozinha, os eletrodomésticos e os roupeiros podem ser acrescentados à proposta."],
            ["Em que zonas trabalham?", "Construímos na Grande Lisboa e na Margem Sul."],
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
        <h2>A tua casa pode subir? Vemos isso contigo.</h2>
        <p>Envia-nos a localização e algumas fotos da casa e respondemos com o que é possível fazer.</p>
        <a href={WA(MSG)} className={s.btnMain}>Falar no WhatsApp</a>
        <small>OBRASNET · construção em LSF desde 2016 · Alvará IMPIC 94665</small>
      </section>
    </main>
  );
}

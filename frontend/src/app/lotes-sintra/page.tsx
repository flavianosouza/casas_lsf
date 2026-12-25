import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import s from "../guia-casa-lsf/guia.module.css";
import l from "./lotes.module.css";
import Comprar from "./Comprar";
import Promessa from "../pacote-tecnico/Promessa";

const URL = "https://casaslsf.com/lotes-sintra";
export const metadata: Metadata = {
  title: "Terrenos em Sintra: o que podes construir antes de dares sinal · guia 19,99 €",
  description:
    "O mapa das zonas do PDM de Sintra e o que a câmara deixa construir em cada cor: valor modal, índice 0,25 e os 160 m² garantidos, solo rústico, Parque Natural, AUGI, 8 armadilhas e 10 perguntas.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Em Sintra, o que podes construir depende da cor do terreno",
    description: "Guia da OBRASNET com o mapa das zonas do PDM de Sintra, as regras de cada cor e os documentos oficiais.",
    url: URL,
    images: ["/lotes-sintra/og.jpg"],
    type: "website",
  },
};

const CORES: [string, string, string][] = [
  [l.riscaAzul, "Espaços habitacionais", "Sem índice fixo: a casa segue o que mais se repete na rua (valor modal) e 30% do terreno fica permeável."],
  [l.riscaVerde, "Baixa densidade", "Índice 0,25, até 2 pisos e metade do terreno permeável. Terrenos com menos de 600 m² que já existiam quando o PDM foi aprovado têm até 160 m² garantidos."],
  [l.lisoBege, "Espaços agrícolas e florestais 2", "Só se constrói em parcelas de 2 hectares (20 000 m²) ou mais, com projeto de exploração."],
  [l.lisoVerde, "Espaços naturais e florestais 1", "Não se constrói, salvo o que já lá existe legalmente."],
];

const CUSTOS = [
  ["“Terreno urbanizável.”", "No PDM de Sintra o solo é urbano ou rústico: “urbanizável” não é uma categoria do plano. Na amostra de 30 anúncios que lemos, 4 usam a palavra.", "No guia: como saber a classe e a cor do terreno antes de pagares."],
  ["“Com vista para a serra.”", "Se o terreno está em espaço natural ou florestal 1, não se constrói. Em espaço agrícola ou florestal 2, só com 2 hectares e projeto de exploração.", "No guia: as regras do solo rústico e a exceção do que já lá está."],
  ["“Dá para uma moradia.”", "Num terreno de baixa densidade com 400 m², o índice de 0,25 dá 100 m² de construção. Se o terreno já existia com menos de 600 m² quando o PDM foi aprovado, tem até 160 m² garantidos.", "No guia: a tabela dos 160 m² e como provar a data do terreno."],
  ["“Vendo uma quota do terreno.”", "Negócios que criem compropriedade ou aumentem o número de donos de um prédio rústico precisam de parecer favorável da câmara (Lei n.º 91/95, artigo 54.º). Sem ele, o negócio é nulo.", "No guia: o que ver na certidão e o que perguntar sobre as AUGI."],
];

const RECEBES = [
  ["O mapa das zonas do PDM", "A planta de ordenamento oficial de todo o concelho numa só imagem, com a chave para leres a cor do teu terreno."],
  ["O que se constrói em cada cor", "Espaços centrais, habitacionais, baixa densidade, aglomerados rurais e solo rústico: índices, pisos e o que fica permeável, em português simples."],
  ["Os 160 m² garantidos", "A regra que protege os terrenos pequenos de baixa densidade, com a conta feita para cada área de terreno."],
  ["8 armadilhas", "“Urbanizável”, a vista para a serra em solo rústico, a quota em vez do lote, a AUGI com contas por pagar, a informação prévia caducada e o PDM que vai mudar."],
  ["10 perguntas antes do sinal", "5 ao vendedor e 5 à câmara, para fazeres por escrito, e como tratar das coisas na câmara."],
  ["Os documentos oficiais", "O regulamento do PDM, a lei das AUGI, o plano do Parque Natural, a planta em alta resolução e os artigos que contam marcados a amarelo."],
];

const FAQ = [
  ["Como recebo?", "Assim que o pagamento é confirmado, abre-se a página para descarregares o guia e o pacote com os documentos. Enviamos também o guia para o teu email."],
  ["Como posso pagar?", "Cartão, MB WAY ou Multibanco, num pagamento seguro da Stripe. Por Multibanco, recebes o link por email assim que o pagamento for confirmado."],
  ["É só para Sintra?", "Sim. As regras mudam de concelho para concelho, por isso cada concelho tem o seu guia. Sintra é o segundo concelho da Grande Lisboa e da Margem Sul com mais terrenos pequenos à venda, logo a seguir a Sesimbra."],
  ["Isto substitui a câmara?", "Não. Explica-te as regras e os documentos públicos e diz-te o que perguntar. A informação que vincula a câmara sobre um terreno concreto é a que a câmara te dá por escrito, e o guia ensina-te a pedi-la."],
  ["Os documentos são oficiais?", "Sim: o regulamento do PDM e as leis vêm do Diário da República; a planta de ordenamento e a legenda vêm do Sistema Nacional de Informação Territorial (DGT). A junção das 9 folhas numa só imagem e as marcas a amarelo são trabalho da OBRASNET e estão identificadas como tal."],
  ["E se o PDM mudar?", "A câmara anunciou em agosto de 2026 que vai rever o PDM. O guia explica o que conta quando entras com um pedido e como uma informação prévia favorável protege o teu terreno."],
  ["E se o meu terreno estiver num plano de pormenor?", "Aí mandam as regras desse plano. O guia diz-te como saber se há um e onde o pedir."],
];

export default function LotesSintra() {
  return (
    <main className={s.page}>
      {/* TOPO: o guia, com o que traz e o preço. Só os botões com o preço abrem o pagamento. */}
      <section className={s.hero}>
        <div className={s.heroTxt}>
          <span className={s.pill}>Sintra · guia + mapa do PDM + documentos</span>
          <h1>O preço do terreno não te diz <em>o que podes construir nele.</em></h1>
          <p className={s.lead}>Em Sintra, quem decide é a cor do terreno no PDM. Lemos tudo por ti e explicamos em português simples.</p>
          <ul className={l.resumo}>
            <li>O que podes construir em cada cor do PDM</li>
            <li>8 armadilhas que o anúncio não mostra</li>
            <li>10 perguntas para fazeres antes do sinal</li>
            <li>O mapa das zonas e os documentos oficiais</li>
          </ul>
          <div className={s.ctas}>
            <Comprar texto="Quero o guia por 19,99 €" cls={`${s.btn} ${l.forte}`} />
            <a href="#dentro" className={s.btnGhost}>Ver o que recebes</a>
          </div>
          <p className={s.nota}>Pagamento único. Cartão, MB WAY ou Multibanco.</p>
          <p className={l.atalho}>Vieste pelo mapa grátis? <Link href="/mapa/sintra">Recebe-o aqui</Link></p>
        </div>
        <div className={s.capa}>
          <Image src="/lotes-sintra/p1.webp" alt="Capa do guia Lotes de Sintra" width={744} height={1053} priority sizes="(max-width: 900px) 70vw, 34vw" />
        </div>
      </section>

      <section className={s.numeros}>
        {[["240", "terrenos até 600 m² à venda"], ["14", "páginas de guia"], ["8", "armadilhas"], ["10", "perguntas antes do sinal"]].map(([n, t]) => (
          <div key={t}><b>{n}</b><span>{t}</span></div>
        ))}
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Tu fazes o que toda a gente faz</span>
        <h2>Abres o idealista. Pões Sintra, até 600 m². Ordenas pelo preço.</h2>
        <div className={l.historia}>
          <p>Aparecem 240 terrenos. O típico tem uns 400 m² e pede cerca de 260 mil euros.</p>
          <p>Vês a vista, a escola, se o anúncio diz “urbanizável”. E ligas para o primeiro.</p>
          <p>Só que <b>o preço diz-te quanto pagas, não o que podes construir.</b> Isso está no PDM, num regulamento de 135 páginas escrito para técnicos.</p>
        </div>
        <p className={s.fonte}>idealista.pt, 11/12/2026: terrenos até 600 m² em Sintra e mediana dos 30 primeiros anúncios (399 m², 259 500 €). Preços de anúncio, não de venda.</p>
      </section>

      <section id="cores" className={s.bloco}>
        <span className={s.kicker}>A cor do terreno</span>
        <h2>Em Sintra, quem diz o que podes construir é a cor do terreno no PDM</h2>
        <Image className={l.mapa} src="/lotes-sintra/cores.webp" alt="Concelho de Sintra visto de satélite com as zonas do PDM por cima" width={1600} height={1360} sizes="(max-width: 1180px) 100vw, 1180px" />
        <div className={l.cores}>
          {CORES.map(([c, t, d]) => (<div key={t} className={l.cor}><i className={c} /><div><h3>{t}</h3><p>{d}</p></div></div>))}
        </div>
        <p className={s.fonte}>Planta de Ordenamento do PDM de Sintra (RCM n.º 7-B/2020, artigos 104.º a 106.º, 114.º e 115.º), DGT/SNIT, sobre imagem Sentinel-2 cloudless 2016 by EOX (dados Copernicus modificados).</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O que o anúncio não mostra</span>
        <h2>As frases que custam dinheiro</h2>
        <div className={l.custos}>
          {CUSTOS.map(([t, d, g]) => (<div key={t} className={l.custo}><h3>{t}</h3><p>{d}</p><p className={l.g}>{g}</p></div>))}
        </div>
        <p className={l.frase}>Nada disto está no anúncio. <em>Tudo isto aparece depois de assinares.</em></p>
        <p className={s.fonte} style={{ textAlign: "center" }}>PDM de Sintra (RCM n.º 7-B/2020), artigos 30.º, 104.º a 106.º e 115.º; Lei n.º 91/95, artigo 54.º; idealista.pt, 11/12/2026.</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>A ordem certa</span>
        <h2>Como se escolhe um terreno (e quase ninguém faz)</h2>
        <ol className={l.passos}>
          <li><b>1</b>Se é urbano ou rústico, e em que cor do PDM</li>
          <li><b>2</b>O que essa cor deixa construir: pisos, área, o que fica permeável</li>
          <li><b>3</b>Se o terreno está limpo: registo, ónus, quota ou lote</li>
          <li><b>4</b>Se há plano de pormenor, Parque Natural ou servidões por cima</li>
          <li><b>5</b>Que custos vêm com ele: AUGI, ligações, infraestruturas</li>
          <li><b>6</b>Só agora: o preço <s>(que é por onde toda a gente começa)</s></li>
        </ol>
      </section>

      <section id="dentro" className={`${s.bloco} ${l.ancora}`}>
        <span className={s.kicker}>O que recebes</span>
        <h2>Tudo o que precisas de saber sobre os terrenos de Sintra</h2>
        <ol className={s.caps}>
          {RECEBES.map(([t, d], i) => (<li key={t}><b>{String(i + 1).padStart(2, "0")}</b><div><h3>{t}</h3><p>{d}</p></div></li>))}
        </ol>
        <div className={s.paginas} style={{ marginTop: "1.4rem" }}>
          {[["p6", "O mapa das zonas do PDM"], ["p7", "Nos bairros manda a rua"], ["p8", "Baixa densidade e os 160 m²"], ["p9", "Solo rústico"], ["p12", "O terreno barato que sai caro"], ["p13", "As perguntas antes do sinal"]].map(([f, a]) => (
            <figure key={f}><Image src={`/lotes-sintra/${f}.webp`} alt={a} width={744} height={1053} sizes="(max-width: 700px) 50vw, 30vw" /><figcaption>{a}</figcaption></figure>
          ))}
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O trabalho que te poupamos</span>
        <h2>Fizemos o que levaria dias</h2>
        <div className={l.historia}>
          <p>Descobrir que plano se aplica ao terreno. Encontrar a folha certa entre as 9 da planta. Ler 135 páginas de regulamento. Perceber o que é o “valor modal” e quem tem direito aos 160 m². E no fim ainda não saber o que perguntar.</p>
          <p><b>Está tudo feito e explicado.</b> Na câmara só vais precisar de confirmar o teu terreno, e já sabes o que pedir.</p>
        </div>
      </section>

      <section className={s.bloco}>
        <div className={s.dois}>
          <div className={s.sim}><h3>É para ti se…</h3><ul>
            <li>Estás a ver terrenos em Sintra (vila, Colares, Galamares, Almargem do Bispo, São João das Lampas, Rio de Mouro…).</li>
            <li>Tens um terreno em vista ou vais dar sinal em breve.</li>
            <li>Queres saber o que podes construir antes de pagar projeto.</li>
          </ul></div>
          <div className={s.nao}><h3>Não é para ti se…</h3><ul>
            <li>Já compraste e já tens projeto aprovado.</li>
            <li>Procuras terreno noutro concelho (há guias de <a href="/lotes-cascais">Cascais</a>, <a href="/lotes-sesimbra">Sesimbra</a>, <a href="/lotes-vila-franca-de-xira">Vila Franca de Xira</a> e <a href="/lotes-palmela">Palmela</a>).</li>
          </ul></div>
        </div>
      </section>

      <section className={s.bloco}>
        <div className={s.autor}>
          <span className={s.kicker}>Quem fez</span>
          <h2>Flaviano Souza, OBRASNET</h2>
          <p>Constrói casas em aço leve na Grande Lisboa e na Margem Sul desde 2016 e anda em obra há mais de 20 anos. Vê sempre o mesmo erro: clientes que chegam com o terreno já comprado e o problema já pago. Este guia é o que gostava que cada um soubesse antes. No Instagram, <a href="https://www.instagram.com/obras_net/" target="_blank" rel="noopener">@obras_net</a>.</p>
        </div>
      </section>

      <section id="comprar" className={s.bloco}>
        <div className={s.oferta}>
          <span className={s.kicker}>Lotes de Sintra</span>
          <h2>O guia antes de dares sinal</h2>
          <div className={s.preco}>19,99 €<small>pagamento único, IVA incluído</small></div>
          <ul>
            <li>Guia em PDF (14 páginas, 12 capítulos)</li>
            <li>O mapa das zonas do PDM de Sintra em alta resolução</li>
            <li>O que se constrói em cada cor, em português simples</li>
            <li>Os 160 m² garantidos aos terrenos pequenos</li>
            <li>8 armadilhas e as 10 perguntas antes do sinal</li>
            <li>Documentos oficiais e os artigos que contam marcados a amarelo</li>
          </ul>
          <Comprar texto="Quero o guia por 19,99 €" cls={s.btnGrande} />
          <p className={s.nota}>Pagamento seguro pela Stripe: cartão, MB WAY ou Multibanco. Descarregas assim que o pagamento for confirmado.</p>
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Perguntas</span>
        <h2>Antes de comprares</h2>
        <div className={s.faq}>{FAQ.map(([q, r]) => (<details key={q}><summary>{q}</summary><p>{r}</p></details>))}</div>
        <p className={s.fonte} style={{ marginTop: "1rem" }}>Guia informativo baseado em documentos públicos, lidos entre 7 e 11/12/2026. Não é aconselhamento jurídico.</p>
      </section>

      {/* O mapa grátis fica no fim: a página é de venda. Quem vem do Reel tem o atalho no topo. */}
      <Promessa
        secundaria
        kicker="Grátis · o mapa no teu email"
        titulo="O mapa das zonas do PDM de Sintra, grátis"
        texto="Todo o concelho numa só imagem, com a cor de cada terreno: às riscas é solo urbano, de cor lisa é solo rústico. Recebe-o no teu email e procura a tua zona."
        img="/lotes-sintra/mapa.webp" w={2400} h={2120}
        alt="Planta de ordenamento do PDM de Sintra com as zonas de todo o concelho"
        ficheiro="/lotes-sintra/mapa-zonas-pdm-sintra-obrasnet.jpg" nomeFicheiro="mapa-zonas-pdm-sintra-obrasnet.jpg"
        botao="Receber o mapa grátis"
        captura="/mapa/sintra"
        nota="Planta oficial do PDM (DGT/SNIT), com as 9 folhas juntas pela OBRASNET"
      />

      <footer className={s.rodape}>OBRASNET UNIP LDA · construção em aço leve desde 2016 · <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a></footer>
      <div className={s.barra}><span>Lotes de Sintra · <b>19,99 €</b></span><Comprar texto="Comprar" cls={s.btnBarra} /></div>
    </main>
  );
}

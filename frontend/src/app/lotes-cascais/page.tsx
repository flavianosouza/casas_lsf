import type { Metadata } from "next";
import Image from "next/image";
import s from "../guia-casa-lsf/guia.module.css";
import l from "./lotes.module.css";
import Comprar from "./Comprar";
import Promessa from "../pacote-tecnico/Promessa";

const URL = "https://casaslsf.com/lotes-cascais";
export const metadata: Metadata = {
  title: "Terrenos em Cascais: o que podes construir antes de dares sinal · guia 19,99 €",
  description:
    "O mapa das zonas do PDM de Cascais e o que a câmara deixa construir em cada cor: os pisos que a rua repete, a parte do terreno que fica permeável, os afastamentos, o solo rústico e o Parque Natural. 8 armadilhas e as perguntas antes do sinal.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Em Cascais, o que podes construir depende da cor do terreno (e do Parque Natural)",
    description: "Guia da OBRASNET com o mapa das zonas do PDM de Cascais, os regimes de proteção do Parque Natural, as regras de cada cor e os documentos oficiais.",
    url: URL,
    images: ["/lotes-cascais/og.jpg"],
    type: "website",
  },
};

const CORES: [string, string, string][] = [
  [l.centV, "Espaços centrais", "Os pisos são os que mais se repetem na tua frente de rua. Onde a rua não tem padrão: índice 0,55 e lote mínimo de 150 m²."],
  [l.habV, "Espaços habitacionais", "Pisos pela moda da rua e uma parte do terreno sempre permeável: 15% até 300 m², 25% até 600 m², 40% acima. Onde a rua não tem padrão: índice 0,50 e afastamentos de 3 m, com 6 m atrás."],
  [l.singV, "Habitacional singular e turístico", "A faixa junto à costa, dentro do Parque Natural: valem as licenças e os alvarás de loteamento em vigor."],
  [l.rustV, "Solo rústico", "Casa nova proibida em qualquer categoria. Só obras e ampliações até 20% em casas legais que já existem."],
  [l.pnscV, "Parque Natural de Sintra-Cascais", "Nas áreas com regime de proteção não há casa nova. Fora dos perímetros urbanos, qualquer obra precisa de parecer do ICNF."],
];

const CUSTOS = [
  ["“Terreno com 301 m².”", "Acima de 300 m², a parte do terreno que tem de ficar permeável passa de 15% para 25%. Um metro a mais e perdes 30 m² de pátio ou piscina.", "No guia: a tabela dos escalões e a conta antes do sinal."],
  ["“Urbanizável.”", "Desde 2023, o PDM de Cascais só tem solo urbano e solo rústico. Na amostra de 30 anúncios que lemos, 8 ainda usam a palavra.", "No guia: como ver a cor do terreno no mapa."],
  ["“Dá para uma moradia de dois pisos.”", "Nas zonas centrais e habitacionais, os pisos são os que mais se repetem na tua frente de rua. Numa rua de casas térreas, a moda é um piso.", "No guia: como contar os pisos da tua rua antes de comprar."],
  ["“Vista para a serra.”", "Nas áreas de proteção do Parque Natural não há casa nova, e fora dos perímetros urbanos nada se constrói com mais de 25% de inclinação.", "No guia: o mapa dos regimes de proteção e o que cada um deixa fazer."],
];

const RECEBES = [
  ["O mapa das zonas do PDM", "A Planta de Ordenamento oficial de todo o concelho, com a chave para leres a cor do teu terreno."],
  ["O mapa do Parque Natural", "Os regimes de proteção do Parque Natural de Sintra-Cascais sobre o satélite, e o que cada um deixa ou não deixa fazer."],
  ["O que se constrói em cada cor", "Espaços centrais e habitacionais, a moda da rua, a parte do terreno que fica permeável, os índices onde a rua não tem padrão e o solo rústico, em português simples."],
  ["8 armadilhas", "A serra abaixo do preço, o “urbanizável”, os 301 m², a rua de casas térreas, o terreno estreito, o alvará antigo, as servidões e a ruína que não conta como casa."],
  ["As perguntas antes do sinal", "Ao vendedor e à câmara, para fazeres por escrito, e como pedir a informação prévia online."],
  ["Os documentos oficiais", "O regulamento do PDM republicado (versão de 2024), o Aviso n.º 15687/2024/2, as duas plantas em alta resolução e os artigos que contam marcados a amarelo."],
];

const FAQ = [
  ["Como recebo?", "Logo a seguir ao pagamento abre-se a página para descarregares o guia e o pacote com os documentos. Enviamos também o guia para o teu email."],
  ["Como posso pagar?", "Cartão ou MB WAY, num pagamento seguro da Stripe."],
  ["É só para Cascais?", "Sim. As regras mudam de concelho para concelho, por isso cada concelho tem o seu guia. Já há guias de Sesimbra, Sintra e Vila Franca de Xira."],
  ["Isto substitui a câmara?", "Não. Explica-te as regras e os documentos públicos e diz-te o que perguntar. A informação que vincula a câmara sobre um terreno concreto é a que a câmara te dá por escrito, e o guia ensina-te a pedi-la."],
  ["Os documentos são oficiais?", "Sim: o regulamento do PDM republicado vem do site da Câmara Municipal de Cascais, o Aviso n.º 15687/2024/2 do Diário da República e as plantas do SNIT, da Direção-Geral do Território. A colocação das plantas no mapa e as marcas a amarelo são trabalho da OBRASNET e estão identificadas como tal."],
  ["E se o PDM mudar?", "Pode mudar: o PDM de Cascais já teve várias alterações desde 2015. Por isso o guia insiste numa informação prévia da câmara, por escrito, antes do sinal."],
  ["E se o meu terreno estiver num plano de pormenor ou loteamento?", "Aí mandam as regras desse plano ou do alvará. O guia diz-te como saber se há um e onde o pedir."],
];

export default function LotesCascais() {
  return (
    <main className={s.page}>
      {/* TOPO: primeiro o que o Reel prometeu (o mapa, gratis); o guia pago vem logo a seguir */}
      <Promessa
        kicker="Grátis · o mapa no teu email"
        titulo="O mapa das zonas do PDM de Cascais, grátis"
        texto="Todo o concelho numa só imagem, com a cor de cada terreno e a chave para a leres. Recebe-o no teu email e procura a tua zona."
        img="/lotes-cascais/mapa.webp" w={2000} h={1384}
        alt="Planta de ordenamento do PDM de Cascais com as zonas de todo o concelho"
        ficheiro="/lotes-cascais/mapa-zonas-pdm-cascais-obrasnet.jpg" nomeFicheiro="mapa-zonas-pdm-cascais-obrasnet.jpg"
        botao="Receber o mapa grátis"
        captura="/mapa/cascais"
        nota="Planta oficial do PDM de Cascais (Qualificação do Solo, 2024, DGT/SNIT), colocada no mapa pela OBRASNET"
      />
      <section className={s.hero} style={{ paddingTop: "2rem" }}>
        <div className={s.heroTxt}>
          <span className={s.pill}>Cascais · guia + mapas do PDM + documentos · 19,99 €</span>
          <h2 className={l.h2Hero}>O preço do terreno não te diz <em>o que podes construir nele.</em></h2>
          <p className={s.lead}>Em Cascais, quem decide é a cor do terreno no PDM, a tua frente de rua e, na serra, o Parque Natural. Lemos tudo por ti e explicamos em português simples.</p>
          <div className={s.ctas}>
            <Comprar texto="Quero saber antes de comprar" />
            <a href="#cores" className={s.btnGhost}>Ver as cores</a>
          </div>
          <p className={s.nota}>Descarregas no momento. Cartão ou MB WAY.</p>
        </div>
        <div className={s.capa}>
          <Image src="/lotes-cascais/p1.webp" alt="Capa do guia Lotes de Cascais" width={744} height={1053} priority sizes="(max-width: 900px) 70vw, 34vw" />
        </div>
      </section>

      <section className={s.numeros}>
        {[["181", "terrenos até 600 m² à venda"], ["14", "páginas de guia"], ["8", "armadilhas"], ["2", "plantas oficiais em alta resolução"]].map(([n, t]) => (
          <div key={t}><b>{n}</b><span>{t}</span></div>
        ))}
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Tu fazes o que toda a gente faz</span>
        <h2>Abres o idealista. Pões Cascais, até 600 m². Ordenas pelo preço.</h2>
        <div className={l.historia}>
          <p>Aparecem 181 terrenos. O típico tem uns 300 m² e pede cerca de 310 mil euros.</p>
          <p>Vês a freguesia, a distância à praia e à A5, se o anúncio diz “urbanizável”. E ligas para o primeiro.</p>
          <p>Só que <b>o preço diz-te quanto pagas, não o que podes construir.</b> Isso está no PDM, num regulamento de 234 páginas escrito para técnicos, e numa planta à parte com os regimes de proteção do Parque Natural.</p>
        </div>
        <p className={s.fonte}>idealista.pt, 11/12/2026: terrenos até 600 m² em Cascais e mediana dos 30 primeiros anúncios (302,5 m², 310 000 €). Preços de anúncio, não de venda.</p>
      </section>

      <section id="cores" className={s.bloco}>
        <span className={s.kicker}>A cor do terreno</span>
        <h2>Em Cascais, quem diz o que podes construir é a cor do terreno no PDM</h2>
        <Image className={l.mapa} src="/lotes-cascais/cores.webp" alt="Concelho de Cascais visto de satélite com as zonas do PDM por cima" width={1600} height={1360} sizes="(max-width: 1180px) 100vw, 1180px" />
        <div className={l.cores}>
          {CORES.map(([c, t, d]) => (<div key={t} className={l.cor}><i className={c} /><div><h3>{t}</h3><p>{d}</p></div></div>))}
        </div>
        <p className={s.fonte}>Planta de Ordenamento do PDM de Cascais (Qualificação do Solo e Regimes de Proteção do PNSC, 2024; artigos 40.º-B a 40.º-O, 44.º, 63.º, 65.º, 70.º e 74.º), DGT/SNIT, sobre imagem Sentinel-2 cloudless 2016 by EOX (dados Copernicus modificados).</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O que o anúncio não mostra</span>
        <h2>As frases que custam dinheiro</h2>
        <div className={l.custos}>
          {CUSTOS.map(([t, d, g]) => (<div key={t} className={l.custo}><h3>{t}</h3><p>{d}</p><p className={l.g}>{g}</p></div>))}
        </div>
        <p className={l.frase}>Nada disto está no anúncio. <em>Tudo isto aparece depois de assinares.</em></p>
        <p className={s.fonte} style={{ textAlign: "center" }}>PDM de Cascais, artigos 40.º-B, 40.º-H a 40.º-N, 41.º, 63.º e 70.º (regulamento republicado, versão de julho de 2024); idealista.pt, 11/12/2026.</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>A ordem certa</span>
        <h2>Como se escolhe um terreno (e quase ninguém faz)</h2>
        <ol className={l.passos}>
          <li><b>1</b>Em que cor do PDM está o terreno</li>
          <li><b>2</b>Se está numa área de proteção do Parque Natural</li>
          <li><b>3</b>O que a rua deixa construir: pisos, afastamentos, alinhamento</li>
          <li><b>4</b>Quanto do terreno tem de ficar permeável</li>
          <li><b>5</b>Se o terreno está limpo: registo, ónus, alvará, servidões</li>
          <li><b>6</b>Só agora: o preço <s>(que é por onde toda a gente começa)</s></li>
        </ol>
      </section>

      <section id="dentro" className={s.bloco}>
        <span className={s.kicker}>O que recebes</span>
        <h2>Tudo o que precisas de saber sobre os terrenos de Cascais</h2>
        <ol className={s.caps}>
          {RECEBES.map(([t, d], i) => (<li key={t}><b>{String(i + 1).padStart(2, "0")}</b><div><h3>{t}</h3><p>{d}</p></div></li>))}
        </ol>
        <div className={s.paginas} style={{ marginTop: "1.4rem" }}>
          {[["p6", "O mapa das zonas do PDM"], ["p7", "Os pisos que a rua repete"], ["p8", "A parte que fica permeável"], ["p10", "O Parque Natural"], ["p12", "O terreno barato que sai caro"], ["p13", "As perguntas antes do sinal"]].map(([f, a]) => (
            <figure key={f}><Image src={`/lotes-cascais/${f}.webp`} alt={a} width={744} height={1053} sizes="(max-width: 700px) 50vw, 30vw" /><figcaption>{a}</figcaption></figure>
          ))}
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O trabalho que te poupamos</span>
        <h2>Fizemos o que levaria dias</h2>
        <div className={l.historia}>
          <p>Descobrir que regras se aplicam ao terreno. Pôr as plantas oficiais no mapa. Ler 234 páginas de regulamento. Perceber o que é o “valor modal” da rua e o que muda acima dos 300 m². E no fim ainda não saber o que perguntar.</p>
          <p><b>Está tudo feito e explicado.</b> Na câmara só vais precisar de confirmar o teu terreno, e já sabes o que pedir.</p>
        </div>
      </section>

      <section className={s.bloco}>
        <div className={s.dois}>
          <div className={s.sim}><h3>É para ti se…</h3><ul>
            <li>Estás a ver terrenos em Cascais (São Domingos de Rana, Alcabideche, Cascais e Estoril, Carcavelos e Parede).</li>
            <li>Tens um terreno em vista ou vais dar sinal em breve.</li>
            <li>Queres saber o que podes construir antes de pagar projeto.</li>
          </ul></div>
          <div className={s.nao}><h3>Não é para ti se…</h3><ul>
            <li>Já compraste e já tens projeto aprovado.</li>
            <li>Procuras terreno noutro concelho (há guias de Sesimbra, Sintra e Vila Franca de Xira, e os próximos vêm a caminho).</li>
          </ul></div>
        </div>
      </section>

      <section className={s.bloco}>
        <div className={s.autor}>
          <span className={s.kicker}>Quem fez</span>
          <h2>Flaviano Souza, OBRASNET</h2>
          <p>Constrói casas em aço leve na Grande Lisboa e na Margem Sul desde 2016 e anda em obra há mais de 20 anos. Vê sempre o mesmo erro: clientes que chegam com o terreno já comprado e o problema já pago. Este guia é o que gostava que cada um soubesse antes. No Instagram, <a href="https://www.instagram.com/obras_net/">@obras_net</a>.</p>
        </div>
      </section>

      <section id="comprar" className={s.bloco}>
        <div className={s.oferta}>
          <span className={s.kicker}>Lotes de Cascais</span>
          <h2>O guia antes de dares sinal</h2>
          <div className={s.preco}>19,99 €<small>pagamento único, IVA incluído</small></div>
          <ul>
            <li>Guia em PDF (14 páginas, 12 capítulos)</li>
            <li>O mapa das zonas do PDM e a planta do Parque Natural em alta resolução</li>
            <li>O que se constrói em cada cor, em português simples</li>
            <li>A regra da parte permeável e os índices onde a rua não tem padrão</li>
            <li>8 armadilhas e as perguntas antes do sinal</li>
            <li>Documentos oficiais e os artigos que contam marcados a amarelo</li>
          </ul>
          <Comprar texto="Quero o guia por 19,99 €" cls={s.btnGrande} />
          <p className={s.nota}>Pagamento seguro pela Stripe: cartão ou MB WAY. Descarregas logo a seguir.</p>
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Perguntas</span>
        <h2>Antes de comprares</h2>
        <div className={s.faq}>{FAQ.map(([q, r]) => (<details key={q}><summary>{q}</summary><p>{r}</p></details>))}</div>
        <p className={s.fonte} style={{ marginTop: "1rem" }}>Guia informativo baseado em documentos públicos, lidos a 11/12/2026. Não é aconselhamento jurídico.</p>
      </section>

      <footer className={s.rodape}>OBRASNET UNIP LDA · construção em aço leve desde 2016 · <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a></footer>
      <div className={s.barra}><span>Lotes de Cascais · <b>19,99 €</b></span><Comprar texto="Comprar" cls={s.btnBarra} /></div>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import s from "../guia-casa-lsf/guia.module.css";
import l from "./lotes.module.css";
import Comprar from "./Comprar";
import Promessa from "../pacote-tecnico/Promessa";

const URL = "https://casaslsf.com/lotes-vila-franca-de-xira";
export const metadata: Metadata = {
  title: "Terrenos em Vila Franca de Xira: o que podes construir antes de dares sinal · guia 19,99 €",
  description:
    "O mapa das zonas do PDM de Vila Franca de Xira e o que a câmara deixa construir em cada cor: a altura da rua, os espaços a urbanizar, as AUGI, o solo rústico e as zonas de cheia de 2024. 8 armadilhas e as perguntas antes do sinal.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Em Vila Franca de Xira, o que podes construir depende da cor do terreno (e da água)",
    description: "Guia da OBRASNET com o mapa das zonas do PDM de Vila Franca de Xira, as zonas inundáveis, as regras de cada cor e os documentos oficiais.",
    url: URL,
    images: ["/lotes-vila-franca-de-xira/og.jpg"],
    type: "website",
  },
};

const CORES: [string, string, string][] = [
  [l.urbV, "Espaços urbanizados", "Sem índice fixo: a altura da casa nova é a média das alturas da frente da rua, entre duas transversais, e respeita o alinhamento dos vizinhos."],
  [l.aurbV, "Espaços a urbanizar", "Índice de 0,35 com 2 pisos (tipo III) até 0,80 com 6 pisos (tipo I), mas por plano de pormenor ou loteamento."],
  [l.reestV, "Bairros de génese ilegal (AUGI)", "Moradia isolada ou geminada até 2 pisos e 7 m; as regras finas saem da unidade de execução do bairro."],
  [l.agriV, "Solo rústico", "Casa nova só em espaço agrícola, com 2 hectares (proprietário) ou 4 hectares (agricultor)."],
  [l.cheiaV, "Zonas inundáveis (desde 29/11/2024)", "Em perigo alto, muito alto ou médio é proibido construir de novo e lotear. Em perigo baixo: sem cave e sem quartos abaixo da cota de cheia."],
];

const CUSTOS = [
  ["“Terreno plano, perto do rio.”", "Desde 29/11/2024, o PDM tem uma planta de zonas inundáveis. Em perigo médio ou alto, não há casa nova; e o risco passa a constar do registo do imóvel.", "No guia: a planta das zonas de cheia e o que fazer em cada classe."],
  ["“Urbanizável.”", "Nos espaços a urbanizar, a ocupação faz-se por plano de pormenor ou loteamento. Sem eles, a moradia sozinha pode não ser possível. Na amostra de 30 anúncios que lemos, 9 usam a palavra.", "No guia: os índices do quadro 6 e o que perguntar sobre o plano."],
  ["“Dá para uma moradia de dois pisos.”", "Nos espaços urbanizados, a altura é a média da rua. Numa rua de casas térreas, a média é um piso.", "No guia: como contar a altura da tua rua antes de comprar."],
  ["“Lote em bairro tranquilo.”", "Se o bairro é uma área de génese ilegal ainda por reconverter, as comparticipações das obras e o alvará por emitir passam para quem compra.", "No guia: os papéis a pedir sobre a AUGI e o lote."],
];

const RECEBES = [
  ["O mapa das zonas do PDM", "A planta de ordenamento oficial de todo o concelho numa só imagem, com a chave para leres a cor do teu terreno."],
  ["O mapa das zonas inundáveis", "A planta oficial de 2024 com as classes de perigo de cheia, e o que cada uma deixa ou não deixa fazer."],
  ["O que se constrói em cada cor", "Espaços urbanizados, a urbanizar, AUGI, aglomerados rurais e solo rústico: alturas, índices e pisos, em português simples."],
  ["8 armadilhas", "O terreno plano perto do rio, o “urbanizável” sem plano, a rua de casas térreas, a AUGI com contas, o solo rústico, o alvará antigo, as faixas de servidão e a ruína que não conta como casa."],
  ["As perguntas antes do sinal", "Ao vendedor e à câmara, para fazeres por escrito, e como pedir a informação prévia."],
  ["Os documentos oficiais", "O regulamento do PDM republicado em 2024, a Declaração n.º 106/2024/2, as duas plantas em alta resolução e os artigos que contam marcados a amarelo."],
];

const FAQ = [
  ["Como recebo?", "Logo a seguir ao pagamento abre-se a página para descarregares o guia e o pacote com os documentos. Enviamos também o guia para o teu email."],
  ["Como posso pagar?", "Cartão ou MB WAY, num pagamento seguro da Stripe."],
  ["É só para Vila Franca de Xira?", "Sim. As regras mudam de concelho para concelho, por isso cada concelho tem o seu guia. Vila Franca de Xira é o terceiro concelho da Grande Lisboa e da Margem Sul com mais terrenos pequenos à venda, depois de Sesimbra e Sintra."],
  ["Isto substitui a câmara?", "Não. Explica-te as regras e os documentos públicos e diz-te o que perguntar. A informação que vincula a câmara sobre um terreno concreto é a que a câmara te dá por escrito, e o guia ensina-te a pedi-la."],
  ["Os documentos são oficiais?", "Sim: o regulamento do PDM e a Declaração n.º 106/2024/2 vêm do Diário da República e do site da câmara; as plantas de ordenamento e das zonas inundáveis vêm do site da Câmara Municipal de Vila Franca de Xira. A junção das folhas numa só imagem e as marcas a amarelo são trabalho da OBRASNET e estão identificadas como tal."],
  ["E se o PDM mudar?", "A câmara tem em curso a 2.ª revisão do PDM. O guia explica como uma informação prévia favorável protege o teu terreno."],
  ["E se o meu terreno estiver num plano de pormenor ou loteamento?", "Aí mandam as regras desse plano ou do alvará. O guia diz-te como saber se há um e onde o pedir."],
];

export default function LotesVFX() {
  return (
    <main className={s.page}>
      {/* TOPO: primeiro o que o Reel prometeu (o mapa, gratis); o guia pago vem logo a seguir */}
      <Promessa
        kicker="Grátis · o mapa no teu email"
        titulo="O mapa das zonas do PDM de Vila Franca de Xira, grátis"
        texto="Todo o concelho numa só imagem, com a cor de cada terreno. Recebe-o no teu email e procura a tua zona."
        img="/lotes-vila-franca-de-xira/mapa.webp" w={2000} h={2201}
        alt="Planta de ordenamento do PDM de Vila Franca de Xira com as zonas de todo o concelho"
        ficheiro="/lotes-vila-franca-de-xira/mapa-zonas-pdm-vila-franca-de-xira-obrasnet.jpg" nomeFicheiro="mapa-zonas-pdm-vila-franca-de-xira-obrasnet.jpg"
        botao="Receber o mapa grátis"
        captura="/mapa/vila-franca-de-xira"
        nota="Planta oficial do PDM (site da Câmara Municipal de Vila Franca de Xira), com as 2 folhas juntas pela OBRASNET"
      />
      <section className={s.hero} style={{ paddingTop: "2rem" }}>
        <div className={s.heroTxt}>
          <span className={s.pill}>Vila Franca de Xira · guia + mapas do PDM + documentos · 19,99 €</span>
          <h2 className={l.h2Hero}>O preço do terreno não te diz <em>o que podes construir nele.</em></h2>
          <p className={s.lead}>Em Vila Franca de Xira, quem decide é a cor do terreno no PDM e, junto ao Tejo, a planta das zonas de cheia de 2024. Lemos tudo por ti e explicamos em português simples.</p>
          <div className={s.ctas}>
            <Comprar texto="Quero saber antes de comprar" />
            <a href="#cores" className={s.btnGhost}>Ver as cores</a>
          </div>
          <p className={s.nota}>Descarregas no momento. Cartão ou MB WAY.</p>
        </div>
        <div className={s.capa}>
          <Image src="/lotes-vila-franca-de-xira/p1.webp" alt="Capa do guia Lotes de Vila Franca de Xira" width={744} height={1053} priority sizes="(max-width: 900px) 70vw, 34vw" />
        </div>
      </section>

      <section className={s.numeros}>
        {[["184", "terrenos até 600 m² à venda"], ["14", "páginas de guia"], ["8", "armadilhas"], ["2", "plantas oficiais em alta resolução"]].map(([n, t]) => (
          <div key={t}><b>{n}</b><span>{t}</span></div>
        ))}
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Tu fazes o que toda a gente faz</span>
        <h2>Abres o idealista. Pões Vila Franca de Xira, até 600 m². Ordenas pelo preço.</h2>
        <div className={l.historia}>
          <p>Aparecem 184 terrenos. O típico tem uns 325 m² e pede cerca de 130 mil euros.</p>
          <p>Vês a freguesia, o acesso à A1, se o anúncio diz “urbanizável”. E ligas para o primeiro.</p>
          <p>Só que <b>o preço diz-te quanto pagas, não o que podes construir.</b> Isso está no PDM, num regulamento de 136 páginas escrito para técnicos, e numa planta de zonas de cheia que entrou em vigor em novembro de 2024.</p>
        </div>
        <p className={s.fonte}>idealista.pt, 11/12/2026: terrenos até 600 m² em Vila Franca de Xira e mediana dos 30 primeiros anúncios (325 m², 130 000 €). Preços de anúncio, não de venda.</p>
      </section>

      <section id="cores" className={s.bloco}>
        <span className={s.kicker}>A cor do terreno</span>
        <h2>Em Vila Franca de Xira, quem diz o que podes construir é a cor do terreno no PDM</h2>
        <Image className={l.mapa} src="/lotes-vila-franca-de-xira/cores.webp" alt="Concelho de Vila Franca de Xira visto de satélite com as zonas do PDM por cima" width={1600} height={1360} sizes="(max-width: 1180px) 100vw, 1180px" />
        <div className={l.cores}>
          {CORES.map(([c, t, d]) => (<div key={t} className={l.cor}><i className={c} /><div><h3>{t}</h3><p>{d}</p></div></div>))}
        </div>
        <p className={s.fonte}>Planta de Ordenamento e planta das Zonas Inundáveis do PDM de Vila Franca de Xira (regulamento republicado pela Declaração n.º 106/2024/2; artigos 23.º, 26.º, 52.º, 55.º, 66.º, 67.º e Anexo V), site da câmara, sobre imagem Sentinel-2 cloudless 2016 by EOX (dados Copernicus modificados).</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O que o anúncio não mostra</span>
        <h2>As frases que custam dinheiro</h2>
        <div className={l.custos}>
          {CUSTOS.map(([t, d, g]) => (<div key={t} className={l.custo}><h3>{t}</h3><p>{d}</p><p className={l.g}>{g}</p></div>))}
        </div>
        <p className={l.frase}>Nada disto está no anúncio. <em>Tudo isto aparece depois de assinares.</em></p>
        <p className={s.fonte} style={{ textAlign: "center" }}>PDM de Vila Franca de Xira, artigos 52.º, 53.º a 55.º, 65.º a 67.º e Anexo V (Declaração n.º 106/2024/2); idealista.pt, 11/12/2026.</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>A ordem certa</span>
        <h2>Como se escolhe um terreno (e quase ninguém faz)</h2>
        <ol className={l.passos}>
          <li><b>1</b>Em que cor do PDM está o terreno</li>
          <li><b>2</b>Se está numa zona de cheia, e com que perigo</li>
          <li><b>3</b>O que essa cor deixa construir: altura, pisos, índice</li>
          <li><b>4</b>Se o terreno está limpo: registo, ónus, alvará, AUGI</li>
          <li><b>5</b>Que custos vêm com ele: comparticipações, ligações, plano por fazer</li>
          <li><b>6</b>Só agora: o preço <s>(que é por onde toda a gente começa)</s></li>
        </ol>
      </section>

      <section id="dentro" className={s.bloco}>
        <span className={s.kicker}>O que recebes</span>
        <h2>Tudo o que precisas de saber sobre os terrenos de Vila Franca de Xira</h2>
        <ol className={s.caps}>
          {RECEBES.map(([t, d], i) => (<li key={t}><b>{String(i + 1).padStart(2, "0")}</b><div><h3>{t}</h3><p>{d}</p></div></li>))}
        </ol>
        <div className={s.paginas} style={{ marginTop: "1.4rem" }}>
          {[["p6", "O mapa das zonas do PDM"], ["p7", "A altura segue a média da rua"], ["p8", "Espaços a urbanizar"], ["p11", "Zonas inundáveis"], ["p12", "O terreno barato que sai caro"], ["p13", "As perguntas antes do sinal"]].map(([f, a]) => (
            <figure key={f}><Image src={`/lotes-vila-franca-de-xira/${f}.webp`} alt={a} width={744} height={1053} sizes="(max-width: 700px) 50vw, 30vw" /><figcaption>{a}</figcaption></figure>
          ))}
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O trabalho que te poupamos</span>
        <h2>Fizemos o que levaria dias</h2>
        <div className={l.historia}>
          <p>Descobrir que regras se aplicam ao terreno. Juntar as folhas da planta de ordenamento e da planta das zonas de cheia. Ler 136 páginas de regulamento. Perceber o que é a “média das cérceas” e o que muda num espaço “a urbanizar”. E no fim ainda não saber o que perguntar.</p>
          <p><b>Está tudo feito e explicado.</b> Na câmara só vais precisar de confirmar o teu terreno, e já sabes o que pedir.</p>
        </div>
      </section>

      <section className={s.bloco}>
        <div className={s.dois}>
          <div className={s.sim}><h3>É para ti se…</h3><ul>
            <li>Estás a ver terrenos em Vila Franca de Xira (Vialonga, Alverca, Póvoa de Santa Iria, Alhandra, Castanheira do Ribatejo, Calhandriz…).</li>
            <li>Tens um terreno em vista ou vais dar sinal em breve.</li>
            <li>Queres saber o que podes construir antes de pagar projeto.</li>
          </ul></div>
          <div className={s.nao}><h3>Não é para ti se…</h3><ul>
            <li>Já compraste e já tens projeto aprovado.</li>
            <li>Procuras terreno noutro concelho (há guias de Sesimbra e de Sintra, e os próximos vêm a caminho).</li>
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
          <span className={s.kicker}>Lotes de Vila Franca de Xira</span>
          <h2>O guia antes de dares sinal</h2>
          <div className={s.preco}>19,99 €<small>pagamento único, IVA incluído</small></div>
          <ul>
            <li>Guia em PDF (14 páginas, 12 capítulos)</li>
            <li>O mapa das zonas do PDM e o mapa das zonas inundáveis em alta resolução</li>
            <li>O que se constrói em cada cor, em português simples</li>
            <li>A regra das zonas de cheia de 2024, classe a classe</li>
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
        <p className={s.fonte} style={{ marginTop: "1rem" }}>Guia informativo baseado em documentos públicos, lidos a 10 e 11/12/2026. Não é aconselhamento jurídico.</p>
      </section>

      <footer className={s.rodape}>OBRASNET UNIP LDA · construção em aço leve desde 2016 · <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a></footer>
      <div className={s.barra}><span>Lotes de Vila Franca de Xira · <b>19,99 €</b></span><Comprar texto="Comprar" cls={s.btnBarra} /></div>
    </main>
  );
}

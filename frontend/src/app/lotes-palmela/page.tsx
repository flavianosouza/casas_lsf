import type { Metadata } from "next";
import Image from "next/image";
import s from "../guia-casa-lsf/guia.module.css";
import l from "./lotes.module.css";
import Comprar from "./Comprar";

const URL = "https://casaslsf.com/lotes-palmela";
export const metadata: Metadata = {
  title: "Terrenos em Palmela: o que podes construir antes de dares sinal · guia 19,99 €",
  description:
    "O PDM de Palmela mudou em agosto de 2026 e a carta oficial na internet ainda mostra o de 1997. As 146 zonas onde o plano novo admite casa, a área mínima de cada uma e a conta da frente de rua que decide o tamanho da casa.",
  alternates: { canonical: URL },
  openGraph: {
    title: "O mapa oficial de Palmela está desatualizado. Desenhámos o certo.",
    description: "Guia da OBRASNET com as 146 zonas do PDM novo de Palmela, as áreas mínimas, a conta da frente de rua e os documentos oficiais.",
    url: URL,
    images: ["/lotes-palmela/og.jpg"],
    type: "website",
  },
};

const ZONAS: [string, string, string][] = [
  ["Edificação dispersa, tipo 1 e tipo 2", "73 manchas · 1.569 hectares", "Têm exatamente a mesma cor na planta e só se distinguem pelo código impresso em cima. Com água pública na rua, o tipo 2 aceita meio hectare e o tipo 1 exige um hectare. A construção são 5 m² por metro de frente de rua sem água pública, 10 m² com água."],
  ["Edificação dispersa, tipo 3", "28 manchas · 1.863 hectares", "A maior área do concelho. A mesma lógica da frente de rua, com a área mínima e o índice próprios do tipo 3."],
  ["Espaços urbanos de baixa densidade", "43 manchas · 340 hectares", "12 m² de construção por metro de frente se a rua não tiver saneamento, 18 m² se tiver, e um mínimo garantido de 250 m² que salva os terrenos pequenos."],
  ["Aglomerados rurais", "2 manchas · 4,5 hectares", "Só há dois em todo o concelho, Lau e Lagoa do Calvo. Até haver plano de pormenor, as infraestruturas e a própria rua de acesso são por conta de quem constrói."],
];

const CUSTOS = [
  ["“Vi na carta oficial que é urbanizável.”", "A carta que toda a gente consulta na internet ainda serve, para Palmela, as categorias do plano de 1997. «Urbanizável» já não existe no plano novo. Quem compara o anúncio com essa carta está a comparar com um plano revogado.", "No guia: as 146 zonas do plano novo, desenhadas sobre a planta oficial."],
  ["“É dispersa, como o terreno do lado.”", "Tipo 1 e tipo 2 têm exatamente a mesma cor na planta. Num, meio hectare chega; no outro, precisas do dobro. Só os distingues pelo código impresso por cima da mancha.", "No guia: o código de cada mancha e a área mínima que lhe corresponde."],
  ["“O terreno é grande, dá uma casa grande.”", "Em edificação dispersa o que podes construir não se mede pelo tamanho do terreno. Mede-se pelos metros de rua à frente dele. Um terreno com 12 metros de frente dá 60 m² de casa, por maior que seja lá para dentro.", "No guia: a conta feita, zona a zona, com exemplos."],
  ["“Compro e depois divido ao meio.”", "O plano não olha só para a parte que queres destacar: olha para o que sobra. Com água pública na rua são precisos 3,5 hectares para dividir; sem água pública, 5. Com 3 hectares não divides nada.", "No guia: as regras do destaque e o que muda se o prédio for anterior ao plano."],
];

const RECEBES = [
  ["O mapa das 146 zonas", "Todas as manchas onde o plano novo admite casa, desenhadas sobre a planta de ordenamento oficial e conferidas à vista sobre satélite."],
  ["A área mínima de cada zona", "Quanto terreno é preciso em cada tipo, e o que muda consoante a rua tenha ou não água pública."],
  ["A conta da frente de rua", "A regra que decide o tamanho da casa em edificação dispersa e em baixa densidade, com a conta feita e exemplos."],
  ["As regras do destaque", "O que trava quem compra para dividir, e porque é que a data de constituição do prédio muda o mínimo."],
  ["As perguntas antes do sinal", "Ao vendedor e à câmara, para fazeres por escrito, e o modelo do pedido de informação prévia já escrito."],
  ["Os documentos oficiais", "O regulamento do PDM (Aviso n.º 19743/2026/2), as plantas de ordenamento em alta resolução e os 9 artigos que contam marcados a amarelo."],
];

const FAQ = [
  ["Como recebo?", "Logo a seguir ao pagamento abre-se a página para descarregares o guia e o pacote com os documentos. Enviamos também o guia para o teu email."],
  ["Como posso pagar?", "Cartão ou MB WAY, num pagamento seguro da Stripe."],
  ["É só para Palmela?", "Sim. As regras mudam de concelho para concelho, por isso cada concelho tem o seu guia."],
  ["Isto substitui a câmara?", "Não. Explica-te as regras e os documentos públicos e diz-te o que perguntar. A informação que vincula a câmara sobre um terreno concreto é a que a câmara te dá por escrito, e o guia traz o modelo desse pedido."],
  ["Os documentos são oficiais?", "Sim: o regulamento vem do Diário da República (Aviso n.º 19743/2026/2, de 10 de agosto de 2026) e as plantas de ordenamento vêm da Câmara Municipal de Palmela. O desenho das zonas sobre a planta e as marcas a amarelo são trabalho da OBRASNET e estão identificados como tal."],
  ["Porque é que a carta oficial está diferente do vosso mapa?", "Porque a carta nacional ainda serve, para Palmela, o plano de 1997. Verificámos camada a camada a 18 de dezembro de 2026. O nosso mapa vem da planta do plano que está mesmo em vigor desde 11 de agosto de 2026."],
  ["E se o meu terreno estiver em REN ou RAN?", "Se o prédio estiver só parcialmente abrangido, a construção tem de ir para a parte não abrangida. O guia explica como ver isso e o que pedir."],
];

export default function LotesPalmela() {
  return (
    <main className={s.page}>
      <section className={s.hero}>
        <div className={s.heroTxt}>
          <span className={s.pill}>Palmela · guia + mapa das zonas + documentos · 19,99 €</span>
          <h1 className={l.h2Hero}>O mapa oficial de Palmela mostra um plano <em>revogado.</em></h1>
          <p className={s.lead}>O plano diretor novo entrou em vigor a 11 de agosto de 2026 e substituiu o de 1997. A carta oficial que toda a gente consulta na internet ainda mostra o velho. Fui à planta do plano novo e desenhei as 146 zonas onde se pode mesmo fazer casa.</p>
          <div className={s.ctas}>
            <Comprar texto="Quero saber antes de comprar" />
            <a href="/mapa/palmela" className={s.btnGhost}>Ver o mapa grátis</a>
          </div>
          <p className={s.nota}>Descarregas no momento. Cartão ou MB WAY.</p>
        </div>
        <div className={s.capa}>
          <Image src="/lotes-palmela/p1.webp" alt="Capa do guia Lotes de Palmela" width={744} height={1053} priority sizes="(max-width: 900px) 70vw, 34vw" />
        </div>
      </section>

      <section className={s.numeros}>
        {[["146", "zonas onde o plano admite casa"], ["3.776", "hectares no total"], ["16", "páginas de guia"], ["9", "artigos marcados a amarelo"]].map(([n, t]) => (
          <div key={t}><b>{n}</b><span>{t}</span></div>
        ))}
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O que descobrimos a fazer este guia</span>
        <h2>A carta nacional que serve de referência está, em Palmela, um plano atrasada</h2>
        <div className={l.historia}>
          <p>Fomos buscar as zonas de Palmela ao serviço oficial, camada a camada. O que de lá veio foram as categorias do plano de 1997 — incluindo «urbanizável», uma classe que o plano novo já não tem.</p>
          <p>Quem lê um anúncio e vai confirmar à carta oficial está a confirmar contra um plano revogado. <b>Por isso o mapa deste guia não vem de lá:</b> vem da planta de ordenamento do plano que está mesmo em vigor, georreferenciada e conferida à vista sobre satélite.</p>
          <p>De 216 terrenos que vimos à venda dentro de zonas onde o plano admite casa, 88 estavam anunciados como «não urbanizável». O anúncio não sabe. O contrário também acontece, e esse é o caro.</p>
        </div>
        <p className={s.fonte}>Serviço de cartografia oficial, verificado camada a camada a 18/12/2026. Planta de Ordenamento do PDM de Palmela, folhas 1.1.A e 1.1.B (Aviso n.º 19743/2026/2, DR 2.ª série n.º 153, 10/08/2026). Levantamento de anúncios feito pela OBRASNET.</p>
      </section>

      <section id="zonas" className={s.bloco}>
        <span className={s.kicker}>As quatro zonas</span>
        <h2>Em Palmela, só quatro zonas admitem uma casa. Em todas as outras, não há casa nenhuma.</h2>
        <div className={l.custos}>
          {ZONAS.map(([t, n, d]) => (<div key={t} className={l.custo}><h3>{t}</h3><p className={l.g}>{n}</p><p>{d}</p></div>))}
        </div>
        <p className={s.fonte}>Manchas e áreas medidas na Planta de Ordenamento, folhas 1.1.A e 1.1.B. Regras dos artigos 70.º, 71.º, 83.º, 93.º, 95.º, 96.º, 97.º e 101.º do regulamento (Aviso n.º 19743/2026/2).</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O que o anúncio não mostra</span>
        <h2>As frases que custam dinheiro</h2>
        <div className={l.custos}>
          {CUSTOS.map(([t, d, g]) => (<div key={t} className={l.custo}><h3>{t}</h3><p>{d}</p><p className={l.g}>{g}</p></div>))}
        </div>
        <p className={l.frase}>Nada disto está no anúncio. <em>Tudo isto aparece depois de assinares.</em></p>
        <p className={s.fonte} style={{ textAlign: "center" }}>Artigos 70.º, 83.º, 95.º e 96.º do regulamento do PDM de Palmela.</p>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>A ordem certa</span>
        <h2>Como se escolhe um terreno em Palmela (e quase ninguém faz)</h2>
        <ol className={l.passos}>
          <li><b>1</b>Em que zona do plano novo cai o terreno, e com que código</li>
          <li><b>2</b>Se tem a área mínima dessa zona, e se o prédio é anterior ao plano</li>
          <li><b>3</b>Se a rua tem água pública e saneamento</li>
          <li><b>4</b>Quantos metros de frente tem para a rua: é isso que dá o tamanho da casa</li>
          <li><b>5</b>Se está em REN ou RAN, e que parte do prédio fica livre</li>
          <li><b>6</b>Só agora: o preço <s>(que é por onde toda a gente começa)</s></li>
        </ol>
      </section>

      <section id="dentro" className={s.bloco}>
        <span className={s.kicker}>O que recebes</span>
        <h2>Tudo o que precisas de saber sobre os terrenos de Palmela</h2>
        <ol className={s.caps}>
          {RECEBES.map(([t, d], i) => (<li key={t}><b>{String(i + 1).padStart(2, "0")}</b><div><h3>{t}</h3><p>{d}</p></div></li>))}
        </ol>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O trabalho que te poupamos</span>
        <h2>Fizemos o que levaria dias</h2>
        <div className={l.historia}>
          <p>Descobrir que o plano mudou. Perceber que a carta oficial ainda serve o antigo. Georreferenciar as duas folhas da planta de ordenamento. Separar as manchas uma a uma e ler o código impresso em cima de cada uma. Ler o regulamento inteiro para saber o que cada código admite. E no fim ainda não saber o que perguntar à câmara.</p>
          <p><b>Está tudo feito e explicado.</b> Na câmara só vais precisar de confirmar o teu terreno, e já sabes o que pedir.</p>
        </div>
      </section>

      <section className={s.bloco}>
        <div className={s.dois}>
          <div className={s.sim}><h3>É para ti se…</h3><ul>
            <li>Estás a ver terrenos em Palmela, Pinhal Novo, Quinta do Anjo, Poceirão ou Marateca.</li>
            <li>Tens um terreno em vista ou vais dar sinal em breve.</li>
            <li>Queres saber o que podes construir antes de pagar projeto.</li>
          </ul></div>
          <div className={s.nao}><h3>Não é para ti se…</h3><ul>
            <li>Já compraste e já tens projeto aprovado.</li>
            <li>Procuras terreno noutro concelho (há guias de Sintra, Cascais, Sesimbra e Vila Franca de Xira).</li>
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
          <span className={s.kicker}>Lotes de Palmela</span>
          <h2>O guia antes de dares sinal</h2>
          <div className={s.preco}>19,99 €<small>pagamento único, IVA incluído</small></div>
          <ul>
            <li>Guia em PDF (16 páginas)</li>
            <li>O mapa das 146 zonas do plano novo, em alta resolução</li>
            <li>A área mínima e a construção permitida em cada zona</li>
            <li>A conta da frente de rua, feita, com exemplos</li>
            <li>As regras do destaque, para quem pensa em dividir</li>
            <li>O modelo do pedido de informação prévia, já escrito</li>
            <li>Os documentos oficiais e os 9 artigos que contam marcados a amarelo</li>
          </ul>
          <Comprar texto="Quero o guia por 19,99 €" cls={s.btnGrande} />
          <p className={s.nota}>Pagamento seguro pela Stripe: cartão ou MB WAY. Descarregas logo a seguir.</p>
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Perguntas</span>
        <h2>Antes de comprares</h2>
        <div className={s.faq}>{FAQ.map(([q, r]) => (<details key={q}><summary>{q}</summary><p>{r}</p></details>))}</div>
        <p className={s.fonte} style={{ marginTop: "1rem" }}>Guia informativo baseado em documentos públicos, lidos a 18/12/2026. Não é aconselhamento jurídico.</p>
      </section>

      <footer className={s.rodape}>OBRASNET UNIP LDA · construção em aço leve desde 2016 · <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a></footer>
      <div className={s.barra}><span>Lotes de Palmela · <b>19,99 €</b></span><Comprar texto="Comprar" cls={s.btnBarra} /></div>
    </main>
  );
}

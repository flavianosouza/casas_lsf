import type { Metadata } from "next";
import Image from "next/image";
import s from "./guia.module.css";
import Comprar from "./Comprar";

const URL = "https://casaslsf.com/guia-casa-lsf";
export const metadata: Metadata = {
  title: "Como construir a tua casa LSF em Portugal sem ser enganado: guia por 27 €",
  description:
    "Guia em PDF para quem tem terreno: custo total, licenciamento, crédito por tranches, como pedir de volta 17% do IVA da obra, os erros mais caros e as 15 perguntas a fazer ao construtor.",
  alternates: { canonical: URL },
  openGraph: { title: "Tens o terreno. Não percas dinheiro na obra.", description: "Guia prático da OBRASNET, 16 páginas, 27 €.", url: URL, images: ["/guia-casa-lsf/capa.webp"], type: "website" },
};

const MEDOS = [
  ["“E se me estiverem a enganar?”", "Recebes dois ou três orçamentos com valores muito diferentes e não sabes qual está certo, nem o que falta em cada um."],
  ["“E se o orçamento estourar?”", "O preço por m² raramente é o custo total. Projeto, taxas, ligações e exteriores aparecem depois, um a um."],
  ["“E se a obra atrasar?”", "Câmara, banco e construtor com calendários diferentes. Sem saberes a ordem real das coisas, cada atraso é uma surpresa."],
];

const CAPITULOS = [
  ["O que é LSF, sem tecnicês", "A parede camada a camada e porque não é “uma casa de lata”."],
  ["LSF ou alvenaria", "Prazos, isolamento, fogo, sismo e cargas, lado a lado."],
  ["Terreno e PDM", "As 8 coisas a confirmar antes de comprar terreno ou pagar projeto."],
  ["O custo total real", "As 12 parcelas de uma casa e os 17% de IVA que podes recuperar."],
  ["Licenciamento passo a passo", "Comunicação prévia, deferimento tácito e os prazos legais da câmara."],
  ["Crédito por tranches", "Como alinhar as tranches do banco com os pagamentos da obra."],
  ["Os 7 erros mais caros", "Tirados de orçamentos reais, e como se evita cada um."],
  ["Como ler um orçamento", "Os 12 capítulos que têm de lá estar e os sinais de alerta."],
  ["Prazos reais, fase a fase", "Do terreno à mudança, e onde se perde mais tempo."],
  ["Checklists", "Terreno, projeto, contrato, crédito, obra e entrega."],
  ["As 15 perguntas", "Para fazeres a qualquer construtor antes de assinar."],
];

const PAGINAS = [
  ["capa", "Capa do guia"], ["iva", "Capítulo 4: custo total e os 17% de IVA"], ["erros", "Capítulo 7: os erros mais caros"],
  ["orcamento", "Capítulo 8: como ler um orçamento"], ["checklists", "Capítulo 10: checklists"], ["perguntas", "Capítulo 11: as 15 perguntas"],
];

const FAQ = [
  ["Como recebo o guia?", "Logo a seguir ao pagamento: abre-se a página para o descarregares e enviamos o PDF para o teu email."],
  ["Como posso pagar?", "Cartão, MB WAY ou Multibanco, num pagamento seguro da Stripe."],
  ["Serve para construir no Brasil?", "Não. O guia é sobre Portugal: câmaras, PDM, Finanças e bancos portugueses."],
  ["Está atualizado?", "Sim, à data de dezembro de 2026: inclui o regime de devolução do IVA de 2026 e as alterações ao licenciamento (Simplex Urbanístico)."],
  ["É um orçamento ou um projeto para a minha casa?", "Não. É o mapa para decidires e contratares com critério. Para um orçamento da tua casa, fala connosco."],
  ["Preciso de perceber de obra?", "Não. Foi escrito para quem nunca construiu, em linguagem simples."],
];

export default function GuiaCasaLSF() {
  return (
    <main className={s.page}>
      <section className={s.hero}>
        <div className={s.heroTxt}>
          <span className={s.pill}>Guia digital · PDF de 16 páginas · 27 €</span>
          <h1>Tens o terreno. <em>Agora não percas dinheiro na obra.</em></h1>
          <p className={s.lead}>O guia prático para construíres a tua casa em Portugal: o custo total real, a câmara, o crédito por tranches, os erros mais caros e as perguntas a fazer antes de assinar. Escrito por quem constrói casas em aço leve desde 2016.</p>
          <div className={s.ctas}>
            <Comprar />
            <a href="#dentro" className={s.btnGhost}>Ver o que tem dentro</a>
          </div>
          <p className={s.nota}>Recebes o PDF no momento, por email. Cartão, MB WAY ou Multibanco.</p>
        </div>
        <div className={s.capa}>
          <Image src="/guia-casa-lsf/capa.webp" alt="Capa do guia Como construir a tua casa LSF em Portugal sem ser enganado" width={744} height={1053} priority sizes="(max-width: 900px) 70vw, 34vw" />
        </div>
      </section>

      <section className={s.numeros}>
        {[["16", "páginas"], ["11", "capítulos"], ["15", "perguntas para o construtor"], ["6", "checklists"]].map(([n, t]) => (
          <div key={t}><b>{n}</b><span>{t}</span></div>
        ))}
      </section>

      <section className={s.bloco}>
        <div className={s.iva}>
          <div>
            <span className={s.kicker}>Capítulo 4</span>
            <h2>Sabias que podes pedir de volta 17% do IVA da obra?</h2>
            <p>Desde 2026, quem constrói a sua habitação própria e permanente pode pedir às Finanças a diferença entre o IVA a 23% e a taxa de 6% nos serviços de empreitada. Há limites, faturas certas e um momento certo para pedir. O guia explica as condições e o caminho no Portal das Finanças.</p>
            <p className={s.fonte}>Fonte: Decreto-Lei n.º 97/2026; exemplo da Doutor Finanças. Confirma o teu caso com um contabilista.</p>
          </div>
          <div className={s.ivaN}><b>42.500 €</b><span>devolvidos numa empreitada de 250.000 €</span></div>
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>O problema</span>
        <h2>Três medos que ouvimos em quase todas as primeiras conversas</h2>
        <div className={s.medos}>
          {MEDOS.map(([t, d]) => (<div key={t}><h3>{t}</h3><p>{d}</p></div>))}
        </div>
        <p className={s.lead} style={{ marginTop: "1.4rem" }}>O guia não te transforma em construtor. Dá-te <b>o mapa da obra inteira</b>: o que confirmar, o que exigir por escrito e onde o dinheiro costuma fugir.</p>
      </section>

      <section id="dentro" className={s.bloco}>
        <span className={s.kicker}>Conteúdo</span>
        <h2>Os 11 capítulos</h2>
        <ol className={s.caps}>
          {CAPITULOS.map(([t, d], i) => (<li key={t}><b>{String(i + 1).padStart(2, "0")}</b><div><h3>{t}</h3><p>{d}</p></div></li>))}
        </ol>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Por dentro</span>
        <h2>Algumas páginas do guia</h2>
        <div className={s.paginas}>
          {PAGINAS.map(([f, a]) => (<figure key={f}><Image src={`/guia-casa-lsf/${f}.webp`} alt={a} width={744} height={1053} sizes="(max-width: 700px) 50vw, 30vw" /><figcaption>{a}</figcaption></figure>))}
        </div>
      </section>

      <section className={s.bloco}>
        <div className={s.dois}>
          <div className={s.sim}><h3>É para ti se…</h3><ul>
            <li>Tens terreno em Portugal (ou estás a tratar dele) e queres construir casa.</li>
            <li>Nunca construíste e queres perceber o essencial antes de falar com construtores.</li>
            <li>Já recebeste orçamentos e não os consegues comparar.</li>
            <li>Queres saber quanto custa tudo junto antes de ires ao banco.</li>
          </ul></div>
          <div className={s.nao}><h3>Não é para ti se…</h3><ul>
            <li>Procuras um projeto ou um orçamento fechado para a tua casa.</li>
            <li>Vais construir fora de Portugal.</li>
            <li>Já és profissional de construção: o conteúdo é para quem começa.</li>
          </ul></div>
        </div>
      </section>

      <section className={s.bloco}>
        <div className={s.autor}>
          <div>
            <span className={s.kicker}>Quem escreveu</span>
            <h2>Flaviano Souza, OBRASNET</h2>
            <p>Fundou a OBRASNET em 2016 e constrói moradias em Light Steel Frame na Grande Lisboa: projeto, BIM e execução. Este guia é a versão escrita do que explica, uma a uma, a quem chega com um terreno e sem saber por onde começar. No Instagram, <a href="https://www.instagram.com/obras_net/" target="_blank" rel="noopener">@obras_net</a>, mostra casas, plantas e obras reais.</p>
          </div>
        </div>
      </section>

      <section id="comprar" className={s.bloco}>
        <div className={s.oferta}>
          <span className={s.kicker}>Guia digital</span>
          <h2>Como construir a tua casa LSF em Portugal sem ser enganado</h2>
          <div className={s.preco}>27 €<small>pagamento único, IVA incluído</small></div>
          <ul>
            <li>PDF de 16 páginas, 11 capítulos</li>
            <li>Como pedir de volta 17% do IVA da empreitada</li>
            <li>Os 7 erros mais caros, tirados de orçamentos reais</li>
            <li>6 checklists e as 15 perguntas para o construtor</li>
            <li>Envio imediato por email</li>
          </ul>
          <Comprar cls={s.btnGrande} />
          <p className={s.nota}>Pagamento seguro pela Stripe: cartão, MB WAY ou Multibanco.</p>
        </div>
      </section>

      <section className={s.bloco}>
        <span className={s.kicker}>Perguntas</span>
        <h2>Antes de comprares</h2>
        <div className={s.faq}>{FAQ.map(([q, r]) => (<details key={q}><summary>{q}</summary><p>{r}</p></details>))}</div>
      </section>

      <footer className={s.rodape}>OBRASNET UNIP LDA · construção em aço leve desde 2016 · <a href="mailto:orcamento@casaslsf.com">orcamento@casaslsf.com</a></footer>
      <div className={s.barra}><span>Guia · <b>27 €</b></span><Comprar texto="Comprar" cls={s.btnBarra} /></div>
    </main>
  );
}

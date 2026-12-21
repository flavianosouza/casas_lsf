import type { Metadata } from "next";
import { cookies } from "next/headers";
import { MODULOS } from "../construtora-com-ia/_conteudo/aulas";
import { ADMIN, COOKIE, comprasDe, lerToken } from "@/app/api/membros/sessao";
import { CATALOGO, FILAS } from "./_catalogo";
import Entrar from "./Entrar";
import Membros, { type Acao, type Item } from "./Membros";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Área de membros", robots: { index: false, follow: false } };

// Área de membros: quem comprou qualquer produto vê tudo o que existe.
// O que é seu abre; o resto aparece com cadeado e leva à página de venda.
export default async function Pagina({ searchParams }: { searchParams: Promise<{ e?: string }> }) {
  const { e } = await searchParams;
  const email = lerToken((await cookies()).get(COOKIE)?.value);
  const compras = email ? await comprasDe(email) : [];
  if (!email || !compras.length) return <Entrar aviso={e === "1" ? "link" : email ? "vazio" : ""} />;

  const br = compras.some((c) => c.br);
  const q = (sid: string) => encodeURIComponent(sid);
  const doCurso = compras.filter((c) => c.produto === "construtora-ia");
  const completo = doCurso.some((c) => c.plano === "completo");
  const curso = doCurso.find((c) => c.plano === "completo") || doCurso[0];
  const cursoHref = curso ? `/construtora-com-ia/aulas?s=${q(curso.sid)}` : "";

  const itens: Item[] = CATALOGO.map((p): Item => {
    const preco = (br && p.precoBr) || p.preco;
    const base = { id: p.id, fila: p.fila, nome: p.nome, meta: p.meta, img: p.img, desc: p.desc };
    if (p.servico) return { ...base, estado: "servico", chip: "Serviço", acoes: [{ rotulo: "Ver os pacotes", href: p.venda }] };
    const compra = p.produto === "construtora-ia"
      ? (p.soCompleto ? (completo ? curso : undefined) : curso)
      : compras.find((c) => c.produto === p.produto && (!p.modelo || c.modelo === p.modelo));
    if (compra) {
      let acoes: Acao[];
      if (p.produto === "construtora-ia") acoes = [{ rotulo: p.soCompleto ? "Abrir o módulo 6" : "Abrir o curso", href: p.soCompleto ? `${cursoHref}#a=m6a1` : cursoHref }];
      else if (p.produto === "guia-casa-lsf") acoes = [{ rotulo: "Descarregar o guia (PDF)", href: `/api/guia/download?s=${q(compra.sid)}` }];
      else if (p.produto === "pacote-tecnico") acoes = [{ rotulo: "Descarregar o pacote", href: `/api/pacote-tecnico/download?s=${q(compra.sid)}` }];
      else acoes = [
        { rotulo: "Descarregar o guia (PDF)", href: `/api/${p.produto}/download?s=${q(compra.sid)}` },
        { rotulo: "Documentos oficiais (ZIP)", href: `/api/${p.produto}/download?s=${q(compra.sid)}&f=zip` },
      ];
      return { ...base, estado: "teu", chip: "", acoes };
    }
    // Quem já tem o curso Essencial pede a passagem ao Completo por email (como na página das aulas).
    if (p.soCompleto && curso) {
      return { ...base, estado: "bloqueado", chip: "Completo", acoes: [{ rotulo: "Pedir a versão Completo", href: "mailto:orcamento@casaslsf.com?subject=Quero%20passar%20para%20a%20vers%C3%A3o%20Completo" }] };
    }
    return { ...base, estado: "bloqueado", chip: preco, acoes: [{ rotulo: `Desbloquear por ${preco}`, href: p.venda }] };
  });

  const aulas = curso
    ? MODULOS.flatMap((m, mi) => (m.completo && !completo ? [] : m.aulas.map((a, ai) => ({ id: a.id, titulo: a.titulo, min: a.min, mod: m.id, etq: `Módulo ${mi} · Aula ${ai + 1}` }))))
    : [];
  const nome = email === ADMIN ? "Flaviano" : (compras.find((c) => c.nome)?.nome || "").split(" ")[0];

  return (
    <Membros
      nome={nome}
      filas={FILAS}
      itens={itens}
      aulas={aulas}
      cursoHref={cursoHref}
      kitHref={curso ? `/api/cia/kit?s=${q(curso.sid)}` : ""}
    />
  );
}

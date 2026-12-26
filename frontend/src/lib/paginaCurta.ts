// Páginas curtas: uma só ação. Sem o menu, o rodapé completo e a janela de saída do site.
// Não confundir com ehPlataforma (lib/plataforma.ts), que é para quem já comprou e troca o menu pelo da área de membros.
const PAGINAS_CURTAS: ReadonlySet<string> = new Set(["/casa-em-o"]); // só planta grátis: ainda não tem pacote

export const ehPaginaCurta = (caminho: string | null | undefined) =>
  !!caminho && PAGINAS_CURTAS.has(caminho.replace(/\/$/, ""));

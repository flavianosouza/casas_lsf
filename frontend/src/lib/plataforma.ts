// Páginas da plataforma de clientes (área de membros e aulas do curso): sem o menu, o rodapé
// e o pop-up de saída do site principal, para a pessoa ficar só com o que comprou.
export const ehPlataforma = (caminho: string | null | undefined) =>
  !!caminho && (caminho === "/membros" || caminho.startsWith("/construtora-com-ia/aulas"));

// Link que abre a área de membros a partir de uma compra: o id da sessão do Stripe identifica o comprador
// (a rota /api/membros/abrir guarda o cookie e segue para /membros).
export const linkMembros = (sid: string) =>
  sid.startsWith("cs_") ? `https://casaslsf.com/api/membros/abrir?s=${encodeURIComponent(sid)}` : "https://casaslsf.com/membros";

// O mesmo, a partir de um link de entrega que leva ?s=<sessão>.
export function linkMembrosDe(link: string): string {
  try {
    return linkMembros(new URL(link).searchParams.get("s") || "");
  } catch {
    return linkMembros("");
  }
}

// Parágrafo para os emails de entrega.
export const paragrafoMembros = (link: string) =>
  `<p>Tudo o que compras no casaslsf.com fica guardado na tua área de membros, onde também vês os outros guias e projetos: <a href="${link}">abrir a área de membros</a>.</p>`;

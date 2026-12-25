import Image from "next/image";
import p from "./pacote.module.css";
import PopupPlanta from "../planta/PopupPlanta";
import { PLANTAS, ehModeloPlanta } from "@/lib/plantaFunil";

// Topo das páginas de venda: primeiro o que o Reel prometeu, com o botão para descarregar grátis.
export default function Promessa(props: {
  kicker: string; titulo: string; texto: string; img: string; w: number; h: number; alt: string;
  ficheiro: string; nomeFicheiro: string; botao: string; nota?: string; largo?: boolean;
  secundaria?: boolean; // quando não é o topo da página: título em h2 e imagem sem prioridade
  captura?: string; // página de captura (/planta/<modelo>): com isto, a planta pede-se por email, num popup aberto nesta página
}) {
  const slug = props.captura ? props.captura.split("/").pop() || "" : "";
  const Titulo = props.secundaria ? "h2" : "h1";
  const d = ehModeloPlanta(slug) ? PLANTAS[slug] : null;
  return (
    <section id="planta" className={`${p.promessa} ${props.largo ? p.promessaLarga : ""}`}>
      <div className={p.promessaTxt}>
        <span className={p.kicker}>{props.kicker}</span>
        <Titulo>{props.titulo}</Titulo>
        <p>{props.texto}</p>
        <a className={p.btnBaixar} {...(props.captura ? { href: props.captura } : { href: props.ficheiro, download: props.nomeFicheiro })}>
          {props.captura
            ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 6l9 7 9-7" /></svg>
            : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M4 19h16" /></svg>}
          {props.botao}
        </a>
        {props.nota && <small className={p.notaPromessa}>{props.nota}</small>}
      </div>
      <figure className={p.promessaImg}>
        <a {...(props.captura ? { href: props.captura } : { href: props.ficheiro, download: props.nomeFicheiro })} aria-label={props.botao}>
          <Image src={props.img} alt={props.alt} width={props.w} height={props.h} priority={!props.secundaria} sizes={props.largo ? "(max-width: 1180px) 100vw, 1180px" : "(max-width: 900px) 100vw, 46vw"} />
        </a>
      </figure>
      {d && <PopupPlanta modelo={slug} nome={d.nome} titulo={d.titulo} />}
    </section>
  );
}

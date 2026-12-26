"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import p from "./pacote.module.css";
import { LOTE_DIFERENTE, MODELOS, SEM_CAD, precoTexto, type Moeda } from "./modelos";

// Logo abaixo da promessa: o pacote técnico em DWG (19,99 € em Portugal, R$ 100 no Brasil; ver PRECO em modelos.ts).
export default function Oferta({ modelo, amostras }: { modelo: string; amostras: [string, string][] }) {
  const m = MODELOS[modelo];
  const [moeda, setMoeda] = useState<Moeda>("eur");
  // A linha do lote guarda o lugar e só aparece quando se sabe que a visita não vem do Brasil: lá a medida pode ser outra.
  const [lote, setLote] = useState<"espera" | "mostra" | "tira">("espera");
  const [a, setA] = useState(false);
  const [erro, setErro] = useState("");
  useEffect(() => {
    fetch("/api/pacote-tecnico/pais").then((r) => r.json()).then((j) => { if (j?.moeda === "brl") setMoeda("brl"); setLote(j?.moeda === "eur" ? "mostra" : "tira"); }).catch(() => setLote("tira"));
  }, []);
  async function comprar() {
    setA(true); setErro("");
    try {
      const q = new URLSearchParams(window.location.search);
      const origem = [q.get("utm_campaign") || q.get("utm_source") || "", q.get("utm_content") || ""].filter(Boolean).join(":");
      const r = await fetch("/api/pacote-tecnico/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ modelo, origem }) });
      const j = await r.json();
      if (j.url) {
        try { (window as unknown as { fbq?: (...x: unknown[]) => void }).fbq?.("track", "InitiateCheckout", { value: j.valor, currency: String(j.moeda).toUpperCase(), content_name: `pacote-tecnico-${modelo}` }); } catch {}
        window.location.href = j.url; return;
      }
      setErro(j.error || "Tenta outra vez.");
    } catch { setErro("Sem ligação. Tenta outra vez."); }
    setA(false);
  }
  return (
    <section id="pacote" className={p.oferta}>
      <div className={p.ofertaTopo}>
        <div className={p.ofertaTxt}>
          <span className={p.kickerAzul}>Para o teu arquiteto · apenas {precoTexto(moeda)}</span>
          <h2>Queres esta casa em formato profissional?</h2>
          <p className={p.lead}>O pacote técnico da {m.nome}, com todos os desenhos em <b>DWG editável</b>: o teu arquiteto abre-os no AutoCAD, adapta a casa ao teu terreno e às regras da tua câmara, e submete o projeto. A planta grátis é para veres a casa. O pacote é para o teu arquiteto trabalhar: traz os desenhos que ele altera.</p>
          <ul className={p.lista}>
            {m.itens ? m.itens.map((t) => <li key={t} dangerouslySetInnerHTML={{ __html: t }} />) : (<>
              <li><b>Desenhos em DWG e DXF</b>: {m.desenhos}</li>
              <li><b>Os mesmos desenhos em PDF</b>, folha a folha e num só ficheiro</li>
              <li><b>Mapa de quantidades em Excel</b>, com fórmulas: envias a várias construtoras, elas só preenchem os preços e comparas artigo a artigo</li>
              <li><b>Mapa de materiais</b>, <b>memória descritiva</b> e <b>caderno de encargos</b></li>
              <li><b>Imagens 3D</b> da casa</li>
            </>)}
          </ul>
        </div>
        <div className={p.caixaCompra}>
          <small>Pacote técnico · {m.codigo}</small>
          <strong>{precoTexto(moeda)}</strong>
          <span>{moeda === "brl" ? "pagamento único, no cartão" : "IVA incluído · pagamento único"}</span>
          {lote !== "tira" && <span style={lote === "espera" ? { visibility: "hidden" } : undefined}><b>{m.lote}</b> {m.loteNota || LOTE_DIFERENTE}</span>}
          <button type="button" className={p.btnComprar} onClick={comprar} disabled={a}>{a ? "A abrir o pagamento…" : "Comprar a planta em DWG"}</button>
          {erro && <em className={p.erro}>{erro}</em>}
          <p className={p.garantias}>Não chega para a câmara: um técnico tem de adaptar, completar e assinar. {m.semCad || SEM_CAD}</p>
          <ul className={p.garantias}>
            <li>Descarregas logo a seguir ao pagamento e recebes o link por email</li>
            <li>Pagamento seguro pela Stripe</li>
            <li>Ficheiros: {m.formatos || "DWG, DXF, PDF, XLSX e CSV"} ({m.tamanho})</li>
          </ul>
        </div>
      </div>
      <div className={p.amostras}>
        {amostras.map(([src, leg]) => (
          <figure key={src}><Image src={src} alt={`${leg}: amostra do pacote técnico da ${m.nome}`} width={1400} height={989} sizes="(max-width: 700px) 85vw, 25vw" /><figcaption>{leg}</figcaption></figure>
        ))}
      </div>
      <p className={p.aviso}>O que este pacote não é: não é um projeto licenciado nem assinado. É uma base de referência de arquitetura, sem revisão de arquiteto, e não inclui as especialidades (estabilidade, redes, térmica, acústica, segurança contra incêndio) nem o licenciamento. O teu arquiteto confirma tudo para o teu terreno, o PDM e o alvará do lote, e assina. Licença de uso para uma construção.</p>
    </section>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ehPlataforma } from "@/lib/plataforma";
import { ehPaginaCurta } from "@/lib/paginaCurta";

// páginas onde o menu se esconde ao rolar para baixo e volta ao rolar para cima
const ESCONDE_AO_ROLAR = ["/cabana-em-a", "/moradia-t4-em-u"];

const links = [
  { href: "/plantas", label: "Plantas" },
  { href: "/custos", label: "Custos" },
  { href: "/metodos", label: "Métodos" },
  { href: "/como-funciona", label: "Como Funciona" },
  { href: "/blog", label: "Blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [escondido, setEscondido] = useState(false);
  const ultimo = useRef(0);
  const esconde = ESCONDE_AO_ROLAR.includes(pathname ?? "");
  useEffect(() => {
    if (!esconde) { setEscondido(false); return; }
    const f = () => {
      const y = window.scrollY, d = y - ultimo.current;
      if (Math.abs(d) < 6) return;
      setEscondido(d > 0 && y > 60);
      ultimo.current = y;
    };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, [esconde]);

  // Páginas curtas de venda: sem menu, para haver uma só ação.
  if (ehPaginaCurta(pathname)) return null;

  // Na plataforma de clientes: barra fina, só com o logótipo, a área de membros e a ajuda.
  const plataforma = ehPlataforma(pathname);
  if (plataforma) {
    const naArea = pathname === "/membros";
    // Quem chega às aulas pelo link do email ainda não tem a sessão da área de membros: entra com a compra.
    const paraMembros = (e: React.MouseEvent<HTMLAnchorElement>) => {
      const sid = new URLSearchParams(window.location.search).get("s") || "";
      if (!naArea && sid) {
        e.preventDefault();
        window.location.href = `/api/membros/abrir?s=${encodeURIComponent(sid)}`;
      }
    };
    return (
      <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: "linear-gradient(180deg, rgba(7,8,10,.92) 0%, rgba(7,8,10,.55) 60%, rgba(7,8,10,0) 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex justify-between items-center">
          <a href="/membros" onClick={paraMembros} className="hover:opacity-80 transition-opacity" aria-label="Área de membros OBRASNET">
            <Image src="/images/logo-obrasnet.png" alt="OBRASNET" width={118} height={30} priority />
          </a>
          <div className="flex items-center gap-4 sm:gap-6 text-sm font-medium">
            {naArea ? (
              <Link href="/" className="text-gray-300 hover:text-white transition-colors">Voltar ao site</Link>
            ) : (
              <a href="/membros" onClick={paraMembros} className="text-gray-200 hover:text-white transition-colors">Área de membros</a>
            )}
            <a href="https://wa.me/351930423456" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">Ajuda</a>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 backdrop-blur-xl transition-transform duration-300 ${escondido && !open ? "-translate-y-full" : ""}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <Image src="/images/logo-obrasnet.png" alt="OBRASNET" width={160} height={41} priority />
        </Link>

        {/* Desktop Links - Centered */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-gray-400 hover:text-white transition-all duration-300 relative group py-2`}
            >
              {l.label}
              <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${pathname === l.href ? "scale-x-100" : ""}`}></span>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-6">
          {/* Entrada dos clientes: só em ecrãs largos, para não apertar o menu */}
          <Link href="/membros" className={`hidden lg:inline text-sm font-medium transition-colors ${pathname === "/membros" ? "text-white" : "text-gray-400 hover:text-white"}`}>
            Área de membros
          </Link>
          <Link href="/simulador" className="btn-primary rounded-full px-8 py-3 text-sm tracking-tight">
            Simular Grátis
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white p-2">
          {open ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden glass border-t border-white/10 px-6 py-6 space-y-4 animate-fade-in">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block text-lg font-medium transition-colors ${pathname === l.href ? "text-blue-400" : "text-gray-300 hover:text-white"}`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/membros" onClick={() => setOpen(false)} className={`block text-lg font-medium transition-colors ${pathname === "/membros" ? "text-blue-400" : "text-gray-300 hover:text-white"}`}>
            Área de membros
          </Link>
          <Link href="/simulador" onClick={() => setOpen(false)} className="btn-primary w-full text-center py-3 mt-4">
            Simular Grátis
          </Link>
        </div>
      )}
    </nav>
  );
}

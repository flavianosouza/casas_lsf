// Pontos 360° da cabana em A. Coordenadas da casa (metros): X oeste (+) / leste (-), Y do vidro (0) para norte (9),
// Z = altura dos olhos. `yaw` = para onde aponta o centro da imagem (0 = norte, 180 = sul, 90 = leste, -90 = oeste).
import { BASE } from "./dados";

export type Ponto = {
  id: string;
  nome: string;
  divisao: string; // id da divisão em DIVISOES
  x: number;
  y: number;
  z: number;
  yaw: number;
  olhar?: number; // longitude inicial no visor (180 = centro da imagem)
  olharLat?: number; // inclinação inicial (negativo = para baixo)
  img: string;
  vizinhos: string[];
  pronto?: boolean; // já tem imagem 360°
};

const R = 1.6; // olhos no rés-do-chão
const M = 4.8; // olhos no mezanino (piso a 3,18 m)
const img = (id: string) => `${BASE}/360/${id}.webp`;

export const PONTOS: Ponto[] = [
  { id: "fora_frente", nome: "Em frente à casa", divisao: "varanda", x: 0, y: -9, z: R, yaw: 0, olhar: 184, olharLat: 4, img: img("fora_frente"), vizinhos: ["varanda_a", "varanda_b", "fora_lado"], pronto: true },
  { id: "fora_lado", nome: "Ao lado da casa", divisao: "varanda", x: -9, y: 3, z: R, yaw: -90, olhar: 170, olharLat: 4, img: img("fora_lado"), vizinhos: ["fora_frente", "varanda_a"], pronto: true },
  { id: "varanda_a", nome: "Varanda", divisao: "varanda", x: -2.4, y: -1.0, z: R, yaw: 0, olhar: 160, olharLat: 2, img: img("varanda_a"), vizinhos: ["varanda_b", "sala_vidro", "fora_frente"], pronto: true },
  { id: "varanda_b", nome: "Varanda", divisao: "varanda", x: 2.4, y: -1.0, z: R, yaw: 0, olhar: 150, olharLat: 2, img: img("varanda_b"), vizinhos: ["varanda_a", "sala_vidro", "fora_frente"], pronto: true },
  { id: "sala_vidro", nome: "Sala, junto ao vidro", divisao: "sala", x: -0.6, y: 0.7, z: R, yaw: 0, olhar: 162, olharLat: -4, img: img("sala_vidro"), vizinhos: ["sala_salamandra", "cozinha", "mez_topo", "varanda_a", "varanda_b"], pronto: true },
  { id: "sala_c", nome: "Sala", divisao: "sala", x: -1.4, y: 2.2, z: R, yaw: 180, img: img("sala_c"), vizinhos: ["sala_vidro", "sala_salamandra", "cozinha", "mez_topo"] },
  { id: "sala_salamandra", nome: "Sala, junto à salamandra", divisao: "sala", x: 2.0, y: 2.6, z: R, yaw: 180, olhar: 198, olharLat: 6, img: img("sala_salamandra"), vizinhos: ["sala_vidro", "cozinha", "mez_topo"], pronto: true },
  { id: "cozinha", nome: "Cozinha", divisao: "cozinha", x: -0.5, y: 5.3, z: R, yaw: 90, olhar: 176, olharLat: -10, img: img("cozinha"), vizinhos: ["sala_vidro", "sala_salamandra", "mez_topo"], pronto: true },
  { id: "wc", nome: "Casa de banho", divisao: "wc", x: -1.1, y: 7.6, z: R, yaw: 90, img: img("wc"), vizinhos: ["cozinha"] },
  { id: "quarto1_a", nome: "Quarto 1", divisao: "quarto1", x: 1.2, y: 5.6, z: R, yaw: 0, img: img("quarto1_a"), vizinhos: ["quarto1_b", "sala_salamandra"] },
  { id: "quarto1_b", nome: "Quarto 1, junto ao roupeiro", divisao: "quarto1", x: 2.5, y: 6.3, z: R, yaw: 0, img: img("quarto1_b"), vizinhos: ["quarto1_a"] },
  { id: "mez_topo", nome: "Mezanino", divisao: "quarto2", x: 0.6, y: 5.0, z: M, yaw: 180, olhar: 187, olharLat: -16, img: img("mez_topo"), vizinhos: ["quarto2", "sala_vidro", "sala_salamandra", "cozinha"], pronto: true },
  { id: "quarto2", nome: "Quarto 2", divisao: "quarto2", x: 0, y: 6.4, z: M, yaw: 0, olhar: 180, olharLat: -8, img: img("quarto2"), vizinhos: ["mez_topo"], pronto: true },
];

// ponto onde se entra ao tocar em cada divisão da planta
export const ENTRADA: Record<string, string> = {
  sala: "sala_vidro",
  cozinha: "cozinha",
  wc: "wc",
  quarto1: "quarto1_a",
  quarto2: "quarto2",
  varanda: "varanda_a",
};

export const PRONTOS = new Set(PONTOS.filter((p) => p.pronto).map((p) => p.id));

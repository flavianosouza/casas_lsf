// Pontos 360° da moradia T4 em U. Coordenadas do modelo 3D (Blender, metros): X = -x da planta, Y = y da planta
// (0 = lado sul, aberto ao pátio; 18,6 = norte, rua), Z = olhos. `yaw` = centro da imagem (0 = norte, 180 = sul).
// Fonte: REELS_VIRAIS/Viral_06_casa_em_U_T4/visita_360/pontos_t4u.txt e t4u_maquete.py.
import type { Ponto } from "../visita-3d/cabana-em-a/pontos";
import type { Casa360 } from "../visita-3d/cabana-em-a/Pano360";

export const BASE360 = "/moradia-t4-em-u";
const img = (id: string) => `${BASE360}/360/${id}.webp`;
const PRONTO = true; // passa a true ponto a ponto com as imagens finais do Blender (casa mobilada)

export const PONTOS_T4U: Ponto[] = [
  { id: "jardim_sul", nome: "Jardim", divisao: "jardim_sul", x: -8.0, y: -4.0, z: 1.6, yaw: 0, img: img("jardim_sul"), vizinhos: ["patio_piscina", "patio_sala"], pronto: PRONTO },
  { id: "patio_piscina", nome: "Pátio com piscina", divisao: "patio_piscina", x: -13.0, y: 2.2, z: 1.6, yaw: 0, img: img("patio_piscina"), vizinhos: ["jardim_sul", "patio_sala", "suite", "quarto2"], pronto: PRONTO },
  { id: "patio_sala", nome: "Pátio, junto à sala", divisao: "patio_sala", x: -8.0, y: 10.6, z: 1.6, yaw: 180, img: img("patio_sala"), vizinhos: ["patio_piscina", "sala", "jardim_sul", "escritorio", "quarto4"], pronto: PRONTO },
  { id: "rua", nome: "Entrada pela rua", divisao: "rua", x: -6.5, y: 22.4, z: 1.6, yaw: 180, img: img("rua"), vizinhos: ["hall"], pronto: PRONTO },
  { id: "sala", nome: "Sala", divisao: "sala", x: -9.95, y: 13.1, z: 1.6, yaw: 180, img: img("sala"), vizinhos: ["patio_sala", "jantar", "cozinha", "hall", "corredor", "escritorio"], pronto: PRONTO },
  { id: "jantar", nome: "Sala de jantar", divisao: "jantar", x: -13.6, y: 15.0, z: 1.6, yaw: 0, img: img("jantar"), vizinhos: ["sala", "cozinha", "corredor"], pronto: PRONTO },
  { id: "cozinha", nome: "Cozinha", divisao: "cozinha", x: -11.6, y: 17.05, z: 1.6, yaw: 180, img: img("cozinha"), vizinhos: ["sala", "jantar", "hall"], pronto: PRONTO },
  { id: "hall", nome: "Hall de entrada", divisao: "hall", x: -6.5, y: 17.3, z: 1.6, yaw: 180, img: img("hall"), vizinhos: ["sala", "cozinha", "rua"], pronto: PRONTO },
  { id: "suite", nome: "Suíte", divisao: "suite", x: -3.6, y: 2.6, z: 1.6, yaw: 90, img: img("suite"), vizinhos: ["wc_suite", "escritorio", "patio_piscina"], pronto: PRONTO },
  { id: "wc_suite", nome: "Casa de banho da suíte", divisao: "wc_suite", x: -3.6, y: 5.7, z: 1.6, yaw: 90, img: img("wc_suite"), vizinhos: ["suite"], pronto: PRONTO },
  { id: "escritorio", nome: "Escritório", divisao: "escritorio", x: -3.3, y: 9.6, z: 1.6, yaw: 90, img: img("escritorio"), vizinhos: ["suite", "sala", "patio_sala"], pronto: PRONTO },
  { id: "quarto2", nome: "Quarto 2", divisao: "quarto2", x: -16.4, y: 2.4, z: 1.6, yaw: 270, img: img("quarto2"), vizinhos: ["corredor", "patio_piscina"], pronto: PRONTO },
  { id: "quarto3", nome: "Quarto 3", divisao: "quarto3", x: -17.0, y: 5.6, z: 1.6, yaw: 270, img: img("quarto3"), vizinhos: ["corredor"], pronto: PRONTO },
  { id: "quarto4", nome: "Quarto 4", divisao: "quarto4", x: -17.0, y: 8.4, z: 1.6, yaw: 270, img: img("quarto4"), vizinhos: ["corredor", "patio_sala"], pronto: PRONTO },
  { id: "wc_filhos", nome: "Casa de banho", divisao: "wc_filhos", x: -17.3, y: 11.4, z: 1.6, yaw: 270, img: img("wc_filhos"), vizinhos: ["corredor"], pronto: PRONTO },
  { id: "corredor", nome: "Corredor dos quartos", divisao: "corredor", x: -18.7, y: 9.0, z: 1.6, yaw: 0, img: img("corredor"), vizinhos: ["quarto2", "quarto3", "quarto4", "wc_filhos", "jantar"], pronto: PRONTO },
];

export const CASA_T4U: Casa360 = { pontos: PONTOS_T4U, base: BASE360, divisoes: [], plantaW: 1200, plantaH: 2133 };

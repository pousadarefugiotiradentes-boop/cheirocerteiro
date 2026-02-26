
import { Incense } from './types';

export interface ExtendedIncense extends Incense {
  stickColor: string;
}

export const INCENSES: ExtendedIncense[] = [
  {
    nome: "Frutos do Bosque",
    tags: ["Alegria", "Sensualidade", "Atração"],
    categoria: "Energia",
    stickColor: "#A855F7",
    descricaoPoetica: "Um sopro selvagem de vitalidade que desperta os sentidos sob o luar da floresta."
  },
  {
    nome: "Papaya Manga",
    tags: ["Energia", "Prazer", "Criatividade"],
    categoria: "Energia",
    stickColor: "#F59E0B",
    descricaoPoetica: "O calor do sol tropical capturado em aroma, transbordando cores e inspiração dourada."
  },
  {
    nome: "Boas Vibras",
    tags: ["Alegria", "Abertura", "Harmonia", "Limpeza"],
    categoria: "Equilíbrio",
    stickColor: "#8B5CF6",
    descricaoPoetica: "Um abraço invisível que limpa os caminhos e traz a leveza de uma manhã de primavera."
  },
  {
    nome: "Rainha da Noite",
    tags: ["Amor", "Mistério", "Sedução"],
    categoria: "Sensualidade",
    stickColor: "#4338CA",
    descricaoPoetica: "O perfume das sombras elegantes, onde o desejo encontra o mistério em um véu inebriante."
  },
  {
    nome: "Bambú",
    tags: ["Harmonia", "Fluidez", "Equilíbrio"],
    categoria: "Equilíbrio",
    stickColor: "#22C55E",
    descricaoPoetica: "A força da flexibilidade e o silêncio do crescimento em um jardim oriental de paz."
  },
  {
    nome: "Sândalo Madeira",
    tags: ["Calma", "Clareza", "Relaxamento Profundo"],
    categoria: "Relaxamento",
    stickColor: "#92400E",
    descricaoPoetica: "Ancoragem sagrada. A madeira que cura, guiando a mente ao seu centro inabalável."
  },
  {
    nome: "Ganesha",
    tags: ["Proteção", "Prosperidade", "Abertura de Caminho"],
    categoria: "Espiritualidade",
    stickColor: "#EF4444",
    descricaoPoetica: "O removedor de obstáculos. Uma prece perfumada que abre portais para a abundância."
  },
  {
    nome: "Nag Champa",
    tags: ["Meditação", "Paz", "Espiritualidade"],
    categoria: "Espiritualidade",
    stickColor: "#3B82F6",
    descricaoPoetica: "Luz prateada da lua em forma de fumaça, conduzindo o espírito por oceanos de serenidade."
  },
  {
    nome: "Baunilha",
    tags: ["Amor", "Doçura", "Bem-Estar"],
    categoria: "Bem-Estar",
    stickColor: "#EAB308",
    descricaoPoetica: "Um retorno ao aconchego. A doçura que acalma o coração como memórias gentis da infância."
  },
  {
    nome: "Azahar",
    tags: ["Alegria", "Paz", "Relaxamento"],
    categoria: "Relaxamento",
    stickColor: "#D97706",
    descricaoPoetica: "Flores de laranjeira em festa. Um aroma que sorri e convida o cansaço a se retirar."
  },
  {
    nome: "Patchouli",
    tags: ["Autoestima", "Sensualidade", "Bem-Estar"],
    categoria: "Sensualidade",
    stickColor: "#78350F",
    descricaoPoetica: "A força da terra e o calor da pele. Um elixir de confiança que desperta a beleza intrínseca."
  },
  {
    nome: "Índia",
    tags: ["Meditação", "Conexão Interna"],
    categoria: "Espiritualidade",
    stickColor: "#06B6D4",
    descricaoPoetica: "A essência de mil anos de sabedoria. Uma jornada introspectiva ao berço das tradições místicas."
  }
];

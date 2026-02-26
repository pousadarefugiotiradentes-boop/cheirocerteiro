
export interface Incense {
  nome: string;
  tags: string[];
  categoria: string;
  descricaoPoetica?: string;
}

export type CategoryMap = Record<string, Incense[]>;

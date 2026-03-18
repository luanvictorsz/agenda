export type Category = 'trabalho' | 'exercicio' | 'estudo' | 'saude' | 'pessoal';

export interface Rotina {
  id: string;
  title: string;
  time: string;
  category: Category;
  days: number[];
  desc: string;
  completedDates: string[];
}

export const CATEGORIES: Record<Category, { label: string; color: string }> = {
  trabalho:  { label: 'TRABALHO',  color: '#00aaff' },
  exercicio: { label: 'EXERCÍCIO', color: '#ff6600' },
  estudo:    { label: 'ESTUDO',    color: '#ffff00' },
  saude:     { label: 'SAÚDE',     color: '#00ff88' },
  pessoal:   { label: 'PESSOAL',   color: '#ff44ff' },
};

export const WEEK_DAYS = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];

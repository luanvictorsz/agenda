import { Rotina } from '../types';

const STORAGE_KEY = 'agenda_hacker_rotinas';

const DEFAULT_ROTINAS: Rotina[] = [
  {
    id: '1',
    title: 'Exercício matinal',
    time: '06:30',
    category: 'exercicio',
    days: [1, 2, 3, 4, 5],
    desc: '30 min de corrida',
    completedDates: [],
  },
  {
    id: '2',
    title: 'Revisão de código',
    time: '09:00',
    category: 'trabalho',
    days: [1, 2, 3, 4, 5],
    desc: 'Revisar PRs pendentes',
    completedDates: [],
  },
  {
    id: '3',
    title: 'Meditação',
    time: '07:00',
    category: 'saude',
    days: [0, 1, 2, 3, 4, 5, 6],
    desc: '15 minutos',
    completedDates: [],
  },
];

export const getRotinas = (): Rotina[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      saveRotinas(DEFAULT_ROTINAS);
      return DEFAULT_ROTINAS;
    }
    return JSON.parse(raw) as Rotina[];
  } catch {
    return DEFAULT_ROTINAS;
  }
};

export const saveRotinas = (rotinas: Rotina[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rotinas));
};

export const addRotina = (rotina: Rotina): void => {
  const all = getRotinas();
  saveRotinas([...all, rotina]);
};

export const updateRotina = (updated: Rotina): void => {
  const all = getRotinas();
  saveRotinas(all.map(r => (r.id === updated.id ? updated : r)));
};

export const deleteRotina = (id: string): void => {
  saveRotinas(getRotinas().filter(r => r.id !== id));
};

export const getTodayKey = (): string =>
  new Date().toISOString().split('T')[0];

export const toggleComplete = (id: string): void => {
  const all = getRotinas();
  const today = getTodayKey();
  saveRotinas(
    all.map(r => {
      if (r.id !== id) return r;
      const already = r.completedDates.includes(today);
      return {
        ...r,
        completedDates: already
          ? r.completedDates.filter(d => d !== today)
          : [...r.completedDates, today],
      };
    })
  );
};

export const isCompletedToday = (rotina: Rotina): boolean =>
  rotina.completedDates.includes(getTodayKey());

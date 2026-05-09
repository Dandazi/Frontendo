export type MoodLevel = 'ATOPE' | 'BIEN' | 'REGULAR' | 'BAJO' | 'BURNOUT';
export type MoodTag = 'EXAMENES' | 'FALTA_DE_SUENO' | 'PROBLEMAS_PERSONALES' | 'CARGA_DE_TAREAS';

export interface User {
  id: string;
  email: string;
  name: string;
  career?: string;
  semester?: number;
}

export interface MoodEntry {
  id: string;
  userId: string;
  level: MoodLevel;
  tags: MoodTag[];
  note?: string;
  createdAt: string;
}

export interface Quote {
  id: string;
  text: string;
  author?: string;
  isActive: boolean;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface CreateMoodEntryDto {
  level: MoodLevel;
  tags: MoodTag[];
  note?: string;
}
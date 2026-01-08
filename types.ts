
export type ViewType = 'overview' | 'cave-mode' | 'routine';

export interface RoutineItem {
  id: string;
  task: string;
  completed: boolean;
  time?: string;
}

export interface CaveModeSettings {
  duration: number; // 30, 60, 90
  startDate: string | null;
  endDate: string | null;
  isActive: boolean;
  goals: [string, string, string]; // Exatamente 3 objetivos
  nonNegotiables: string[];
}

export type TurnoTipo = 'medico' | 'cancha' | 'meet' | 'otro';

export interface Turno {
  id: string;
  tipo: TurnoTipo;
  titulo: string;
  fecha: string; // YYYY-MM-DD
  hora: string; // HH:mm
  lugar?: string;
  notas?: string;
  recordatorioMinutos?: number; // ej: 60 = 1 hora antes
}

export const TIPOS_TURNO: Record<
  TurnoTipo,
  { label: string; icon: 'medical-services' | 'sports-soccer' | 'videocam' | 'event' }
> = {
  medico: { label: 'Médico', icon: 'medical-services' },
  cancha: { label: 'Cancha de fútbol', icon: 'sports-soccer' },
  meet: { label: 'Meet', icon: 'videocam' },
  otro: { label: 'Otro', icon: 'event' },
};

export const RECORDATORIO_OPCIONES = [
  { value: 0, label: 'Sin recordatorio' },
  { value: 15, label: '15 min antes' },
  { value: 30, label: '30 min antes' },
  { value: 60, label: '1 hora antes' },
  { value: 120, label: '2 horas antes' },
  { value: 1440, label: '1 día antes' },
] as const;

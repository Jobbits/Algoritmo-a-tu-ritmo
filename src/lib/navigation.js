import { UsersRound, Heart, ShieldCheck, SearchCheck } from 'lucide-react';

/** Menú principal (PDF: Inicio · Ayuda · Experiencia · Cómic) */
export const NAV = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/ayuda', label: 'Ayuda' },
  { to: '/experiencia', label: 'Experiencia' },
  { to: '/comic', label: 'Cómic' },
];

/** Ícono de cada pilar de la campaña */
export const PILAR_ICON = {
  convivencia: UsersRound,
  identidad: Heart,
  seguridad: ShieldCheck,
  informacion: SearchCheck,
};

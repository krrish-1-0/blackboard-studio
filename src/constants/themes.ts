import type { NoteThemeId, ThemeId } from '../types/board';

export interface BoardThemeConfig {
  id: ThemeId;
  name: string;
  bg: string;
  surface: string;
  gridDot: string;
  gridLine: string;
  gridLineMajor: string;
  ruledLine: string;
  isLight: boolean;
  defaultStrokeColor: string;
}

export const STUDIO_ACCENT = '#EAB308';

export const BOARD_THEMES: Record<ThemeId, BoardThemeConfig> = {
  'pitch-black': {
    id: 'pitch-black',
    name: 'Charcoal',
    bg: '#0F1412',
    surface: '#151C19',
    gridDot: 'rgba(226, 232, 240, 0.1)',
    gridLine: 'rgba(226, 232, 240, 0.036)',
    gridLineMajor: 'rgba(226, 232, 240, 0.072)',
    ruledLine: 'rgba(226, 232, 240, 0.055)',
    isLight: false,
    defaultStrokeColor: '#E8ECF2',
  },
  chalkboard: {
    id: 'chalkboard',
    name: 'Chalkboard',
    bg: '#12211C',
    surface: '#172923',
    gridDot: 'rgba(216, 240, 228, 0.11)',
    gridLine: 'rgba(216, 240, 228, 0.038)',
    gridLineMajor: 'rgba(216, 240, 228, 0.075)',
    ruledLine: 'rgba(216, 240, 228, 0.06)',
    isLight: false,
    defaultStrokeColor: '#EBF5EE',
  },
  'deep-slate': {
    id: 'deep-slate',
    name: 'Midnight',
    bg: '#141722',
    surface: '#1A1E2C',
    gridDot: 'rgba(180, 194, 218, 0.11)',
    gridLine: 'rgba(180, 194, 218, 0.038)',
    gridLineMajor: 'rgba(180, 194, 218, 0.076)',
    ruledLine: 'rgba(180, 194, 218, 0.06)',
    isLight: false,
    defaultStrokeColor: '#EBF0F7',
  },
  light: {
    id: 'light',
    name: 'Soft Paper',
    bg: '#F4F2EC',
    surface: '#FFFFFF',
    gridDot: 'rgba(15, 23, 42, 0.11)',
    gridLine: 'rgba(15, 23, 42, 0.042)',
    gridLineMajor: 'rgba(15, 23, 42, 0.085)',
    ruledLine: 'rgba(82, 144, 255, 0.11)',
    isLight: true,
    defaultStrokeColor: '#1E232E',
  },
};

export interface NoteThemeConfig {
  id: NoteThemeId;
  label: string;
  role: string;
  accent: string;
  glow: string;
  darkBg: string;
  lightBg: string;
  headerBgDark: string;
  headerBgLight: string;
}

export const NOTE_THEMES: Record<NoteThemeId, NoteThemeConfig> = {
  cyan: {
    id: 'cyan',
    label: 'Cobalt',
    role: 'Main concepts & definitions',
    accent: '#5290FF',
    glow: 'rgba(82, 144, 255, 0.14)',
    darkBg: 'rgba(20, 24, 34, 0.92)',
    lightBg: 'rgba(255, 255, 255, 0.96)',
    headerBgDark: 'rgba(82, 144, 255, 0.07)',
    headerBgLight: 'rgba(82, 144, 255, 0.06)',
  },
  amber: {
    id: 'amber',
    label: 'Amber',
    role: 'Key formulas & reminders',
    accent: '#E2A43B',
    glow: 'rgba(226, 164, 59, 0.14)',
    darkBg: 'rgba(27, 24, 19, 0.92)',
    lightBg: 'rgba(255, 253, 247, 0.96)',
    headerBgDark: 'rgba(226, 164, 59, 0.07)',
    headerBgLight: 'rgba(226, 164, 59, 0.07)',
  },
  emerald: {
    id: 'emerald',
    label: 'Sage',
    role: 'Examples, solutions & actions',
    accent: '#34B87A',
    glow: 'rgba(52, 184, 122, 0.14)',
    darkBg: 'rgba(19, 27, 23, 0.92)',
    lightBg: 'rgba(248, 253, 250, 0.96)',
    headerBgDark: 'rgba(52, 184, 122, 0.07)',
    headerBgLight: 'rgba(52, 184, 122, 0.06)',
  },
  coral: {
    id: 'coral',
    label: 'Rose',
    role: 'Questions & open items',
    accent: '#E0607E',
    glow: 'rgba(224, 96, 126, 0.14)',
    darkBg: 'rgba(28, 21, 24, 0.92)',
    lightBg: 'rgba(255, 249, 250, 0.96)',
    headerBgDark: 'rgba(224, 96, 126, 0.07)',
    headerBgLight: 'rgba(224, 96, 126, 0.06)',
  },
  violet: {
    id: 'violet',
    label: 'Iris',
    role: 'Summaries & deep-dive notes',
    accent: '#8E78F2',
    glow: 'rgba(142, 120, 242, 0.14)',
    darkBg: 'rgba(23, 21, 33, 0.92)',
    lightBg: 'rgba(250, 249, 255, 0.96)',
    headerBgDark: 'rgba(142, 120, 242, 0.07)',
    headerBgLight: 'rgba(142, 120, 242, 0.06)',
  },
};

export const BLACKBOARD_PALETTE = [
  '#E8ECF2',
  '#5290FF',
  '#E2A43B',
  '#34B87A',
  '#E0607E',
  '#8E78F2',
  '#38BDF8',
  '#FB923C',
  '#FACC15',
  '#94A3B8',
  '#64748B',
  '#1E232E',
];

export const TEXT_HIGHLIGHT_COLORS = [
  { name: 'Cobalt', color: 'rgba(82, 144, 255, 0.28)', text: '#5290FF' },
  { name: 'Amber', color: 'rgba(226, 164, 59, 0.34)', text: '#E2A43B' },
  { name: 'Sage', color: 'rgba(52, 184, 122, 0.28)', text: '#34B87A' },
  { name: 'Rose', color: 'rgba(224, 96, 126, 0.3)', text: '#E0607E' },
];

export const BOARD_TAG_COLORS = [
  '#5290FF',
  '#E2A43B',
  '#34B87A',
  '#E0607E',
  '#8E78F2',
  '#64748B',
];

import { useTheme } from '../contexts/ThemeContext';

export function useScreenColors() {
  const { theme } = useTheme();
  const isClassic = theme === 'classic';

  return {
    isClassic,
    bg: isClassic ? '#f0f0e8' : '#1e293b',
    headerBg: isClassic
      ? 'linear-gradient(180deg,#6688cc 0%,#4466aa 100%)'
      : 'linear-gradient(180deg,#1e293b 0%,#0f172a 100%)',
    headerText: '#ffffff',
    headerSub: isClassic ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.5)',
    itemBg: 'transparent',
    itemSelectedBg: isClassic
      ? 'linear-gradient(180deg,#4466cc 0%,#2244aa 100%)'
      : 'linear-gradient(180deg,#0ea5e9 0%,#0284c7 100%)',
    itemSelectedText: '#ffffff',
    itemText: isClassic ? '#111' : '#e2e8f0',
    itemSub: isClassic ? '#777' : '#94a3b8',
    border: isClassic ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.05)',
    footerBg: isClassic ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.03)',
    footerText: isClassic ? '#888' : '#64748b',
    chevron: isClassic ? '#bbb' : '#475569',
  };
}

export function fmt(s: number) {
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
}

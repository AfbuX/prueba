// Paleta de colores Tron
export const COLORS = {
  background: '#000000',
  grid: 'rgba(0, 243, 255, 0.03)',
  cyan: '#00f3ff',
  red: '#ff073a',
  yellow: '#f9f002',
  darkBlue: '#1a1a2e',
  gray: '#666666',
  grayDark: '#333333',
};

// Configuración de modos
export const MODES = {
  pomodoro: {
    time: 0.25 * 60,
    color: '#00f3ff',
    label: 'ENFÓCATE',
    neonClass: 'cyan',
    glowColor: '#00f3ff',
  },
  short: {
    time: 0.05 * 60,
    color: '#ff073a',
    label: 'DESCANSA',
    neonClass: 'red',
    glowColor: '#ff073a',
  },
  long: {
    time: 0.15 * 60,
    color: '#f9f002',
    label: 'RELÁJATE',
    neonClass: 'yellow',
    glowColor: '#f9f002',
  },
};

export type ModeType = 'pomodoro' | 'short' | 'long';
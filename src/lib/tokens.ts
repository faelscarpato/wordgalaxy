/**
 * DESIGN TOKENS - CODY-CLONE-SYSTEM 2026
 * Semantic palette and UI constants for Word Galaxy.
 */

export const TOKENS = {
  COLORS: {
    APP_BG: '#2E0B83', // Purple 800
    SURFACE_PRIMARY: '#5C2FD4', // Purple 600
    CTA_PRIMARY: '#FFC928', // Yellow 500
    CTA_STROKE: '#D88900', // Yellow 700
    MAGIC_GLOW: '#40D5FF', // Cyan 500
    SUCCESS_ACTION: '#2ED67B', // Green 600
    TEXT_LIGHT: '#FFFFFF',
    TEXT_DARK: '#1A054D',
  },
  SHADOWS: {
    INFLATABLE: '0 8px 0 #D88900',
    INFLATABLE_PRESSED: '0 2px 0 #D88900',
    SURFACE: '0 6px 0 #3D1BA0',
  },
  ANIMATIONS: {
    GLOW_PULSE: 'glow-pulse 1.6s infinite ease-in-out',
    COMPRESS: 'scale(0.95)',
    POP: 'scale(1.1)',
  },
  FONTS: {
    ROUNDED: '"Fredoka", "Baloo 2", cursive',
  }
} as const;

import { useEffect, useState } from 'react';

export const themes = [
  { id: 'parchment', label: 'Parchment' },
  { id: 'midnight', label: 'Midnight' },
  { id: 'arcane', label: 'Arcane' },
  { id: 'grove', label: 'Grove' },
] as const;

export type ThemeId = (typeof themes)[number]['id'];

const STORAGE_KEY = 'rwi-theme';

export function getInitialTheme(): ThemeId {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && themes.some((t) => t.id === saved)) return saved as ThemeId;
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'midnight' : 'parchment';
}

export function applyTheme(theme: ThemeId) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    if (bg) meta.setAttribute('content', bg);
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeId>(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  return { theme, setTheme };
}

/** Small vibration on supported phones; silently ignored elsewhere. */
export function haptic(pattern: number | number[] = 12) {
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* not supported */
  }
}

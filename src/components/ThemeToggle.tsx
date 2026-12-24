import React, { useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'dark' | 'light';

// Also read by the inline script in index.html / design-system.html, which
// applies the saved theme before first paint. Keep the key in sync.
const STORAGE_KEY = 'stellar_scan_theme';

export const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  );
  const next: Theme = theme === 'dark' ? 'light' : 'dark';
  const Icon = next === 'light' ? Sun : Moon;

  const switchTheme = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage blocked: the theme still applies for this visit.
    }
    setTheme(next);
  };

  return (
    <button
      type="button"
      onClick={switchTheme}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="btn btn-outline w-11 h-11 flex items-center justify-center flex-shrink-0"
    >
      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
};

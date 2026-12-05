'use client';
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Moon, Sun, Monitor } from 'lucide-react';

type Preference = 'light' | 'dark' | 'system';
type ThemeState = { theme: 'light' | 'dark'; preference: Preference; setPreference: (p: Preference) => void };
const ThemeContext = createContext<ThemeState>({ theme: 'dark', preference: 'system', setPreference: () => {} });
export function useTheme() { return useContext(ThemeContext); }

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreferenceState] = useState<Preference>('system');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const apply = useCallback((p: Preference) => {
    const next = p === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : p;
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    setTheme(next);
  }, []);
  const setPreference = useCallback((p: Preference) => {
    setPreferenceState(p);
    try { localStorage.setItem('gp-theme', p); } catch {}
    apply(p);
  }, [apply]);
  useEffect(() => {
    let saved: Preference = 'system';
    try { const value = localStorage.getItem('gp-theme'); if (value === 'dark' || value === 'light') saved = value; } catch {}
    setPreferenceState(saved); apply(saved);
    const media = matchMedia('(prefers-color-scheme: dark)');
    const changed = () => { let p = 'system'; try { p = localStorage.getItem('gp-theme') || 'system'; } catch {} if (p === 'system') apply('system'); };
    media.addEventListener('change', changed);
    return () => media.removeEventListener('change', changed);
  }, [apply]);
  return <ThemeContext.Provider value={{ theme, preference, setPreference }}>{children}</ThemeContext.Provider>;
}
export function ThemeSwitch() {
  const { theme, preference, setPreference } = useTheme();
  return <div className="theme-control">
    <button className="theme-toggle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={() => setPreference(theme === 'dark' ? 'light' : 'dark')}>
      <Sun size={15} className={theme === 'light' ? 'theme-active' : ''} /><span className="theme-track"><span className="theme-thumb" /></span><Moon size={14} className={theme === 'dark' ? 'theme-active' : ''} />
    </button>
    <button className="system-theme" aria-label="Use system theme" aria-pressed={preference === 'system'} title="Use system theme" onClick={() => setPreference('system')}><Monitor size={13} /></button>
  </div>;
}

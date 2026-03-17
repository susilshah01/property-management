import { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

type ThemeContextValue = { isDark: boolean; toggleTheme: () => void };
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const [isDark, setIsDark] = useState(() => localStorage.getItem('pm-theme') === 'dark');
  const value = useMemo<ThemeContextValue>(
    () => ({
      isDark,
      toggleTheme: () => {
        setIsDark((v) => {
          const next = !v;
          localStorage.setItem('pm-theme', next ? 'dark' : 'light');
          window.location.reload();
          return next;
        });
      }
    }),
    [isDark]
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};










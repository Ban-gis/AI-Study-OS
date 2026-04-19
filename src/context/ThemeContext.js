import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);
const THEME_KEY = "ai-study-os-theme";

function getInitialTheme() {
  if (typeof window === "undefined") return "dark";

  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage errors
  }

  return window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setIsTransitioning(true);

    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);

    // smooth UI transition pulse
    const timeout = setTimeout(() => {
      setIsTransitioning(false);
    }, 300);

    return () => clearTimeout(timeout);
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === "dark",

      toggleTheme: () => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
      },

      setTheme,
      isTransitioning,
    }),
    [theme, isTransitioning]
  );

  return (
    <ThemeContext.Provider value={value}>
      <div
        className={`transition-all duration-300 ${
          isTransitioning ? "opacity-90" : "opacity-100"
        }`}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
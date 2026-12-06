import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggle: () => void;
};

const KEY = "theme";
type Theme = "dark" | "light";

const ThemeContext = createContext<ThemeContextType | null>(null);

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem(KEY);
    if(!saved) return "dark";
    return (saved === "dark" || saved === "light") ? saved : "dark";
  })

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  localStorage.setItem(KEY, theme);
}, [theme] );

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggle: () => setTheme((prev) => (prev === "dark" ? "light" : "dark")),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) throw new Error("useTheme must be used within Theme Provider");

  return context;
}

import { createContext, useContext, useEffect, useState } from "react";

export type ColorThemeName = "violet" | "blue" | "emerald" | "rose" | "orange" | "teal" | "indigo" | "amber" | "crimson";

export type FontSize = "small" | "default" | "large";

export interface ColorThemeConfig {
  name: ColorThemeName;
  label: string;
  primary: string;
  secondary: string;
  primaryDark: string;
  secondaryDark: string;
  swatch: string;
}

export const COLOR_THEMES: ColorThemeConfig[] = [
  {
    name: "violet",
    label: "Violet",
    primary: "249 89% 66%",
    secondary: "217 91% 60%",
    primaryDark: "249 89% 66%",
    secondaryDark: "217 91% 60%",
    swatch: "hsl(249, 89%, 66%)",
  },
  {
    name: "blue",
    label: "Blue",
    primary: "213 100% 55%",
    secondary: "199 89% 48%",
    primaryDark: "213 100% 65%",
    secondaryDark: "199 89% 58%",
    swatch: "hsl(213, 100%, 55%)",
  },
  {
    name: "emerald",
    label: "Emerald",
    primary: "160 84% 39%",
    secondary: "168 76% 42%",
    primaryDark: "160 84% 50%",
    secondaryDark: "168 76% 52%",
    swatch: "hsl(160, 84%, 39%)",
  },
  {
    name: "rose",
    label: "Rose",
    primary: "340 82% 52%",
    secondary: "280 87% 65%",
    primaryDark: "340 82% 62%",
    secondaryDark: "280 87% 70%",
    swatch: "hsl(340, 82%, 52%)",
  },
  {
    name: "orange",
    label: "Orange",
    primary: "25 95% 53%",
    secondary: "43 96% 56%",
    primaryDark: "25 95% 60%",
    secondaryDark: "43 96% 62%",
    swatch: "hsl(25, 95%, 53%)",
  },
  {
    name: "teal",
    label: "Teal",
    primary: "183 74% 40%",
    secondary: "199 89% 48%",
    primaryDark: "183 74% 52%",
    secondaryDark: "199 89% 58%",
    swatch: "hsl(183, 74%, 40%)",
  },
  {
    name: "indigo",
    label: "Indigo",
    primary: "226 70% 55%",
    secondary: "243 75% 59%",
    primaryDark: "226 70% 65%",
    secondaryDark: "243 75% 69%",
    swatch: "hsl(226, 70%, 55%)",
  },
  {
    name: "amber",
    label: "Amber",
    primary: "38 92% 50%",
    secondary: "32 95% 44%",
    primaryDark: "38 92% 60%",
    secondaryDark: "32 95% 54%",
    swatch: "hsl(38, 92%, 50%)",
  },
  {
    name: "crimson",
    label: "Crimson",
    primary: "0 72% 51%",
    secondary: "350 80% 49%",
    primaryDark: "0 72% 61%",
    secondaryDark: "350 80% 59%",
    swatch: "hsl(0, 72%, 51%)",
  },
];

const FONT_SIZE_MAP: Record<FontSize, string> = {
  small: "14px",
  default: "16px",
  large: "18px",
};

interface ColorThemeContextValue {
  theme: ColorThemeName;
  setTheme: (name: ColorThemeName) => void;
  config: ColorThemeConfig;
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
}

const ColorThemeContext = createContext<ColorThemeContextValue>({
  theme: "violet",
  setTheme: () => {},
  config: COLOR_THEMES[0],
  fontSize: "default",
  setFontSize: () => {},
});

function applyTheme(config: ColorThemeConfig, isDark: boolean) {
  const root = document.documentElement;
  const p = isDark ? config.primaryDark : config.primary;
  const s = isDark ? config.secondaryDark : config.secondary;
  root.style.setProperty("--primary", p);
  root.style.setProperty("--secondary", s);
  root.style.setProperty("--ring", p);
  root.style.setProperty("--sidebar-primary", p);
  root.style.setProperty("--sidebar-ring", p);
}

function applyFontSize(size: FontSize) {
  document.documentElement.style.fontSize = FONT_SIZE_MAP[size];
}

export function ColorThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ColorThemeName>(() => {
    return (localStorage.getItem("color-theme") as ColorThemeName) || "violet";
  });
  const [fontSize, setFontSizeState] = useState<FontSize>(() => {
    return (localStorage.getItem("font-size") as FontSize) || "default";
  });

  const config = COLOR_THEMES.find(t => t.name === theme) || COLOR_THEMES[0];

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    applyTheme(config, isDark);

    const observer = new MutationObserver(() => {
      const dark = document.documentElement.classList.contains("dark");
      applyTheme(config, dark);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [config]);

  useEffect(() => {
    applyFontSize(fontSize);
  }, [fontSize]);

  const setTheme = (name: ColorThemeName) => {
    localStorage.setItem("color-theme", name);
    setThemeState(name);
  };

  const setFontSize = (size: FontSize) => {
    localStorage.setItem("font-size", size);
    setFontSizeState(size);
  };

  return (
    <ColorThemeContext.Provider value={{ theme, setTheme, config, fontSize, setFontSize }}>
      {children}
    </ColorThemeContext.Provider>
  );
}

export function useColorTheme() {
  return useContext(ColorThemeContext);
}

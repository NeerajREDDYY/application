export type ThemeColors = {
  primary: string;
  primaryDark: string;
  primarySoft: string;
  accent: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  textPrimary: string;
  textSecondary: string;
  border: string;
  success: string;
  warning: string;
  info: string;
  shadow: string;
};

export const lightColors: ThemeColors = {
  primary: "#0f766e",
  primaryDark: "#0b3b36",
  primarySoft: "#ccfbf1",
  accent: "#f59e0b",
  background: "#f5f7fb",
  surface: "#ffffff",
  surfaceAlt: "#eef2f7",
  textPrimary: "#0f172a",
  textSecondary: "#64748b",
  border: "#e2e8f0",
  success: "#22c55e",
  warning: "#f59e0b",
  info: "#38bdf8",
  shadow: "#0f172a",
};

export const darkColors: ThemeColors = {
  primary: "#14b8a6",
  primaryDark: "#0f766e",
  primarySoft: "#134e4a",
  accent: "#fbbf24",
  background: "#0b1220",
  surface: "#121b2b",
  surfaceAlt: "#1a2538",
  textPrimary: "#e2e8f0",
  textSecondary: "#94a3b8",
  border: "#1f2a3a",
  success: "#22c55e",
  warning: "#f59e0b",
  info: "#38bdf8",
  shadow: "#000000",
};

export const getThemeColors = (scheme: "light" | "dark" | null | undefined) =>
  scheme === "dark" ? darkColors : lightColors;

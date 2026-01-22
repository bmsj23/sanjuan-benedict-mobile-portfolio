// theme configuration for the portfolio app
// colors based on github's color palette

export const lightTheme = {
  background: "#ffffff",
  surface: "#f6f8fa",
  primary: "#24292f",
  secondary: "#57606a",
  accent: "#0969da",
  border: "#d0d7de",
  success: "#1a7f37",
};

export const darkTheme = {
  background: "#0d1117",
  surface: "#161b22",
  primary: "#c9d1d9",
  secondary: "#8b949e",
  accent: "#58a6ff",
  border: "#30363d",
  success: "#3fb950",
};

export type Theme = typeof lightTheme;
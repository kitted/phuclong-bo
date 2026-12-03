import { createTheme } from "@mui/material/styles";
import themeRTL from "./theme-rtl";

const headings = Object.fromEntries(
  ["h1", "h2", "h3", "h4", "h5", "h6"].map((key) => [
    key,
    { ...themeRTL.typography[key], color: "#e8f2ff" },
  ])
);

export const workspaceDarkTheme = createTheme(themeRTL, {
  palette: {
    mode: "dark",
    background: { default: "#101b2b", paper: "#18283d" },
    text: { primary: "#e8f2ff", secondary: "#b1c3d9", main: "#b1c3d9", focus: "#e8f2ff" },
    divider: "#39526c",
    action: {
      active: "#b6c9e3",
      hover: "#8bbdf51c",
      selected: "#8bbdf533",
      disabled: "#7a8fa8",
      disabledBackground: "#24334a",
      focus: "#8bbdf545",
    },
    dark: { main: "#e8f2ff", focus: "#ffffff" },
    light: { main: "#334b66", focus: "#4a6683" },
    primary: { main: "#d2adff", focus: "#e5cbff" },
    secondary: { main: "#b6c9e3", focus: "#d8e6fa" },
    info: { main: "#8cc6ff", focus: "#a7d8ff" },
    success: { main: "#81e0ad", focus: "#9bebc1" },
    warning: { main: "#ffd082", focus: "#ffdda5" },
    error: { main: "#ff9ba8", focus: "#ffb5be" },
  },
  typography: headings,
});

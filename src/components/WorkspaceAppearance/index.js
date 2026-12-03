import { createContext, useContext, useLayoutEffect, useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import Icon from "@mui/material/Icon";
import Tooltip from "@mui/material/Tooltip";
import themeRTL from "assets/theme/theme-rtl";
import { workspaceDarkTheme } from "assets/theme/workspaceDark";

const storageKey = "phuclong-bo-appearance";
const AppearanceContext = createContext({ mode: "light", toggleMode: () => {} });
export const useWorkspaceAppearance = () => useContext(AppearanceContext);

function initialMode() {
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Use the system preference if storage is restricted.
  }
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function WorkspaceAppearanceProvider({ children }) {
  const [mode, setMode] = useState(initialMode);
  useLayoutEffect(() => {
    document.documentElement.dataset.boTheme = mode;
    return () => delete document.documentElement.dataset.boTheme;
  }, [mode]);

  const toggleMode = () => {
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      // The theme still works for the current session.
    }
  };

  return (
    <AppearanceContext.Provider value={{ mode, toggleMode }}>
      <ThemeProvider theme={mode === "dark" ? workspaceDarkTheme : themeRTL}>
        {children}
      </ThemeProvider>
    </AppearanceContext.Provider>
  );
}

export function WorkspaceThemeToggle() {
  const { mode, toggleMode } = useWorkspaceAppearance();
  const label = mode === "dark" ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối";
  return (
    <Tooltip title={label}>
      <IconButton aria-label={label} onClick={toggleMode}>
        <Icon>{mode === "dark" ? "light_mode" : "dark_mode"}</Icon>
      </IconButton>
    </Tooltip>
  );
}

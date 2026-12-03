import Icon from "@mui/material/Icon";
import { workspaceColor } from "assets/theme/workspaceSx";

export default function WorkspaceGlyph({ children, color = "var(--bo-accent)" }) {
  return (
    <Icon
      aria-hidden="true"
      sx={(theme) => ({
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 32,
        height: 32,
        fontSize: 22,
        flexShrink: 0,
        color: workspaceColor(theme, color, true),
        background: "transparent",
      })}
    >
      {children}
    </Icon>
  );
}

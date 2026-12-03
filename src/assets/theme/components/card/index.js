// Soft UI Dashboard PRO React Base Styles
import borders from "assets/theme/base/borders";
const { borderRadius } = borders;

const card = {
  styleOverrides: {
    root: {
      display: "flex",
      flexDirection: "column",
      position: "relative",
      minWidth: 0,
      wordWrap: "break-word",
      background: "var(--bo-panel-fill, #ffffff)",
      backgroundClip: "border-box",
      border: "1px solid var(--bo-line, #d8e3ee)",
      borderRadius: borderRadius.xl,
      boxShadow: "var(--bo-card-shadow, 0 3px 14px #183e660d)",
    },
  },
};

export default card;

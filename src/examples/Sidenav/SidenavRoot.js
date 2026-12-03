import Drawer from "@mui/material/Drawer";
import { styled } from "@mui/material/styles";

export default styled(Drawer)(({ theme, ownerState }) => ({
  "& .MuiDrawer-paper": {
    inset: "12px auto 12px 12px",
    margin: 0,
    height: "auto",
    width: 248,
    maxWidth: "calc(100vw - 24px)",
    borderRadius: 23,
    overflow: "hidden",
    whiteSpace: "normal",
    [theme.breakpoints.up("xl")]: {
      width: ownerState.miniSidenav ? 76 : 248,
      transition: theme.transitions.create("width", { duration: 180 }),
    },
  },
}));

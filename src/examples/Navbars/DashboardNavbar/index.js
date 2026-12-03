import AppBar from "@mui/material/AppBar";
import Icon from "@mui/material/Icon";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import KeyboardDoubleArrowLeft from "@mui/icons-material/KeyboardDoubleArrowLeft";
import KeyboardDoubleArrowRight from "@mui/icons-material/KeyboardDoubleArrowRight";
import { useSelector } from "react-redux";
import NotificationCenter from "components/NotificationCenter";
import StaffAccountMenu from "components/StaffAccountMenu";
import { WorkspaceThemeToggle } from "components/WorkspaceAppearance";
import { useWorkspaceNavigation } from "components/WorkspaceNavigation";
import { setMiniSidenav, useSoftUIController } from "context";

export default function DashboardNavbar({ hiddenOnPhone = false }) {
  const [controller, dispatch] = useSoftUIController();
  const { miniSidenav, fixedNavbar } = controller;
  const { page, openSearch } = useWorkspaceNavigation();
  const isAdmin = useSelector(
    (state) => String(state.auth?.user?.role || "").toLowerCase() === "admin"
  );
  const toggleLabel = miniSidenav ? "Mở điều hướng" : "Thu gọn điều hướng";

  return (
    <AppBar
      component="header"
      elevation={0}
      position={fixedNavbar ? "sticky" : "static"}
      color="inherit"
      className="bo-topbar bo-glass-surface"
      sx={{
        display: isAdmin
          ? { xs: "none", xl: "block" }
          : { xs: hiddenOnPhone ? "none" : "block", md: "block" },
      }}
    >
      <Toolbar className="bo-toolbar">
        <IconButton
          type="button"
          className="bo-sidebar-toggle"
          aria-label={toggleLabel}
          aria-controls="bo-sidebar"
          aria-expanded={!miniSidenav}
          onClick={() => setMiniSidenav(dispatch, !miniSidenav)}
        >
          {miniSidenav ? <KeyboardDoubleArrowRight /> : <KeyboardDoubleArrowLeft />}
        </IconButton>
        <div className="bo-page-label">
          {page.group && <span>{page.group}</span>}
          <strong>{page.label}</strong>
        </div>
        <button
          className="bo-search-trigger"
          type="button"
          onClick={openSearch}
          aria-label="Tìm chức năng"
          aria-keyshortcuts="Control+k Meta+k"
        >
          <Icon aria-hidden="true">search</Icon>
          <span>Tìm chức năng</span>
          <kbd>
            {typeof navigator !== "undefined" && /Mac/.test(navigator.platform) ? "⌘ K" : "Ctrl K"}
          </kbd>
        </button>
        <NotificationCenter />
        <WorkspaceThemeToggle />
        <StaffAccountMenu />
      </Toolbar>
    </AppBar>
  );
}

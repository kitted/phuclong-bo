import { useEffect } from "react";
import Icon from "@mui/material/Icon";
import IconButton from "@mui/material/IconButton";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { NavLink, useLocation } from "react-router-dom";
import { useWorkspaceNavigation } from "components/WorkspaceNavigation";
import { useSoftUIController, setMiniSidenav } from "context";
import SidenavRoot from "examples/Sidenav/SidenavRoot";

export default function Sidenav({ role }) {
  const [controller, dispatch] = useSoftUIController();
  const { miniSidenav } = controller;
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up("xl"));
  const { pathname } = useLocation();
  const { groups } = useWorkspaceNavigation();
  const compact = desktop && miniSidenav;
  const close = () => setMiniSidenav(dispatch, true);

  useEffect(() => {
    setMiniSidenav(dispatch, !desktop);
  }, [dispatch, desktop]);

  useEffect(() => {
    if (!desktop) setMiniSidenav(dispatch, true);
  }, [dispatch, desktop, pathname]);

  return (
    <SidenavRoot
      className={`bo-sidebar${compact ? " bo-sidebar-compact" : ""}`}
      id="bo-sidebar"
      variant={desktop ? "permanent" : "temporary"}
      open={desktop || !miniSidenav}
      onClose={close}
      PaperProps={{ className: "bo-glass-surface" }}
      ownerState={{ miniSidenav }}
    >
      <div className="bo-brand-row">
        <NavLink
          className="bo-brand"
          to={role === "staff" ? "/staff-home" : "/dashboards"}
          aria-label="Phúc Long, trang chính"
        >
          <span className="bo-brand-mark" aria-hidden="true">
            PL<span>+</span>
          </span>
          <span className="bo-brand-copy">
            <strong>Phúc Long</strong>
            <small>Quản lý bán hàng & kho</small>
          </span>
        </NavLink>
        {!desktop && (
          <IconButton aria-label="Đóng điều hướng" onClick={close}>
            <Icon>close</Icon>
          </IconButton>
        )}
      </div>
      <nav aria-label="Điều hướng chính" className="bo-sidebar-list">
        {groups.map(({ title, items }) => (
          <div key={title} className="bo-nav-group" role="group" aria-label={title}>
            {!compact && <span className="bo-nav-label">{title}</span>}
            {items.map((item) => (
              <NavLink
                className="bo-nav-link"
                to={item.path}
                key={item.path}
                title={compact ? item.label : undefined}
                aria-label={item.label}
                onClick={desktop ? undefined : close}
              >
                <Icon aria-hidden="true">{item.icon}</Icon>
                {!compact && <span>{item.label}</span>}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
    </SidenavRoot>
  );
}

import Icon from "@mui/material/Icon";
import IconButton from "@mui/material/IconButton";
import { NavLink } from "react-router-dom";
import NotificationCenter from "components/NotificationCenter";
import SoftBox from "components/SoftBox";
import StaffAccountMenu from "components/StaffAccountMenu";
import { useWorkspaceNavigation } from "components/WorkspaceNavigation";

const primaryItems = [
  ["/dashboards", "space_dashboard", "Tổng quan"],
  ["/hoa-don", "receipt_long", "Hóa đơn"],
  ["/khach-hang", "groups", "Khách hàng"],
  ["/ton-kho", "inventory_2", "Tồn kho"],
];

export default function AdminTouchNavigation() {
  const { page, openSearch } = useWorkspaceNavigation();

  return (
    <>
      <SoftBox
        component="header"
        className="admin-touch-header bo-touch-header bo-glass-surface"
        display={{ xs: "flex", xl: "none" }}
      >
        <span className="bo-brand-mark" aria-hidden="true">
          PL<span>+</span>
        </span>
        <div className="bo-page-label">
          {page.group && <span>{page.group}</span>}
          <strong>{page.label}</strong>
        </div>
        <IconButton aria-label="Tìm chức năng" onClick={openSearch}>
          <Icon>search</Icon>
        </IconButton>
        <NotificationCenter />
        <StaffAccountMenu />
      </SoftBox>
      <SoftBox
        component="nav"
        aria-label="Điều hướng nhanh"
        className="admin-touch-bottom-nav bo-dock bo-glass-surface"
        display={{ xs: "flex", xl: "none" }}
      >
        {primaryItems.map(([path, icon, label]) => (
          <NavLink to={path} key={path} className="bo-dock-item">
            <Icon aria-hidden="true">{icon}</Icon>
            <span>{label}</span>
          </NavLink>
        ))}
        <button type="button" className="bo-dock-item" onClick={openSearch}>
          <Icon aria-hidden="true">apps</Icon>
          <span>Tất cả</span>
        </button>
      </SoftBox>
    </>
  );
}

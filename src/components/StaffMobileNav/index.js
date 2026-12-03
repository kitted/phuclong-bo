import Icon from "@mui/material/Icon";
import { NavLink } from "react-router-dom";
import SoftBox from "components/SoftBox";
import SalesLocationTracker from "layouts/staff-home/sales-location-tracker";
import { useWorkspaceNavigation } from "components/WorkspaceNavigation";

const items = [
  ["/staff-home", "home", "Bảng tin"],
  ["/hoa-don", "receipt_long", "Hóa đơn"],
  ["/thu-cong-no", "payments", "Công nợ"],
  ["/khach-hang", "people", "Khách hàng"],
];

export default function StaffMobileNav() {
  const { openSearch } = useWorkspaceNavigation();
  return (
    <SoftBox
      component="nav"
      aria-label="Điều hướng bán hàng"
      className="bo-dock bo-staff-dock bo-glass-surface"
      display={{ xs: "flex", md: "none" }}
    >
      <SalesLocationTracker floating />
      {items.map(([path, icon, label]) => (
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
  );
}

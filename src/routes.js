// Phuc Long Warehouse App – Routes
import { lazy } from "react";
import Shop from "examples/Icons/Shop";
import Office from "examples/Icons/Office";
import Document from "examples/Icons/Document";
import CustomerSupport from "examples/Icons/CustomerSupport";
import SpaceShip from "examples/Icons/SpaceShip";
import Cube from "examples/Icons/Cube";

// Load each workspace only when its route is opened.
const Default = lazy(() => import("layouts/dashboards/default"));
const DanhMuc = lazy(() => import("layouts/danh-muc"));
const HangHoa = lazy(() => import("layouts/hang-hoa"));
const NhapKho = lazy(() => import("layouts/nhap-kho"));
const HoaDon = lazy(() => import("layouts/hoa-don"));
const QuanLyXe = lazy(() => import("layouts/quan-ly-xe"));
const TonKho = lazy(() => import("layouts/ton-kho"));
const NhaCungCap = lazy(() => import("layouts/nha-cung-cap"));
const BaoCao = lazy(() => import("layouts/bao-cao"));
const KhachHang = lazy(() => import("layouts/khach-hang"));
const KhuyenMai = lazy(() => import("layouts/khuyen-mai"));
const NhanVien = lazy(() => import("layouts/nhan-vien"));
const AuditLogs = lazy(() => import("layouts/audit-logs"));
const StaffHome = lazy(() => import("layouts/staff-home"));
const ThuCongNo = lazy(() => import("layouts/thu-cong-no"));
const BackupData = lazy(() => import("layouts/backup-data"));
const DailyOperations = lazy(() => import("layouts/nghiep-vu-ngay/v2"));
const QuickNotes = lazy(() => import("layouts/quick-notes"));
const WebsiteAdmin = lazy(() => import("layouts/website-admin"));
const WebsiteProducts = lazy(() => import("layouts/website-products"));
const WebsiteProductEditor = lazy(() => import("layouts/website-product-editor"));
const WebsiteContents = lazy(() => import("layouts/website-contents"));
const WebsiteContentEditor = lazy(() => import("layouts/website-content-editor"));
const Leads = lazy(() => import("layouts/leads"));
const CustomerCoins = lazy(() => import("layouts/customer-coins"));
const DocumentSafety = lazy(() => import("layouts/document-safety"));
const WarrantyReturns = lazy(() => import("layouts/warranty-returns"));
const SalesRoutes = lazy(() => import("layouts/sales-routes"));

const routes = [
  {
    type: "route",
    name: "Bảng tin bán hàng",
    key: "staff-home",
    route: "/staff-home",
    component: <StaffHome />,
    permission: ["staff"],
  },
  {
    type: "route",
    name: "Thu công nợ",
    key: "thu-cong-no",
    route: "/thu-cong-no",
    component: <ThuCongNo />,
    permission: ["staff"],
  },
  // ─── Section: Quản trị website ───────────────────────────────────────────
  { type: "title", title: "Quản trị website", key: "title-website", permission: ["admin"] },
  {
    type: "collapse",
    name: "Đơn hàng & dữ liệu",
    key: "website-admin",
    icon: <Document size="12px" />,
    route: "/website-admin",
    noCollapse: true,
    component: <WebsiteAdmin />,
    permission: ["admin"],
  },
  {
    type: "route",
    name: "Tạo sản phẩm website",
    key: "website-product-new",
    route: "/website-products/new",
    component: <WebsiteProductEditor />,
    permission: ["admin"],
  },
  {
    type: "route",
    name: "Biên tập sản phẩm website",
    key: "website-product-edit",
    route: "/website-products/:id/edit",
    component: <WebsiteProductEditor />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Sản phẩm website",
    key: "website-products",
    icon: <Cube size="12px" />,
    route: "/website-products",
    noCollapse: true,
    component: <WebsiteProducts />,
    permission: ["admin"],
  },
  {
    type: "route",
    name: "Tạo bài viết website",
    key: "website-content-new",
    route: "/website-contents/new",
    component: <WebsiteContentEditor />,
    permission: ["admin"],
  },
  {
    type: "route",
    name: "Biên tập bài viết website",
    key: "website-content-edit",
    route: "/website-contents/:id/edit",
    component: <WebsiteContentEditor />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Bài viết website",
    key: "website-contents",
    icon: <Document size="12px" />,
    route: "/website-contents",
    noCollapse: true,
    component: <WebsiteContents />,
    permission: ["admin"],
  },

  // ─── Dashboard & vận hành nội bộ ─────────────────────────────────────────
  { type: "title", title: "Vận hành nội bộ", key: "title-internal", permission: ["admin"] },
  {
    type: "collapse",
    name: "Note nhanh cho sale",
    key: "quick-notes",
    icon: <Document size="12px" />,
    route: "/quick-notes",
    noCollapse: true,
    component: <QuickNotes />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Nghiệp vụ trong ngày",
    key: "nghiep-vu-ngay",
    icon: <Document size="12px" />,
    route: "/nghiep-vu-ngay",
    noCollapse: true,
    component: <DailyOperations />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Tổng quan",
    key: "dashboards",
    icon: <Shop size="12px" />,
    route: "/dashboards",
    noCollapse: true,
    component: <Default />,
    permission: ["admin"],
  },

  // ─── Section: Kho hàng ────────────────────────────────────────────────────
  { type: "title", title: "Kho hàng", key: "title-kho", permission: ["admin", "staff"] },

  {
    type: "collapse",
    name: "Danh mục", // <-- Route Danh mục mới thêm
    key: "danh-muc",
    icon: <Document size="12px" />,
    route: "/danh-muc",
    noCollapse: true,
    component: <DanhMuc />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Hàng hóa",
    key: "hang-hoa",
    icon: <Cube size="12px" />,
    route: "/hang-hoa",
    noCollapse: true,
    component: <HangHoa />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Nhập kho",
    key: "nhap-kho",
    icon: <Document size="12px" />,
    route: "/nhap-kho",
    noCollapse: true,
    component: <NhapKho />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Tồn kho",
    key: "ton-kho",
    icon: <Office size="12px" />,
    route: "/ton-kho",
    noCollapse: true,
    component: <TonKho />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Hàng bảo hành",
    key: "warranty-returns",
    icon: <Cube size="12px" />,
    route: "/warranty-returns",
    noCollapse: true,
    component: <WarrantyReturns />,
    permission: ["admin"],
  },

  // ─── Section: Bán hàng ────────────────────────────────────────────────────
  { type: "title", title: "Bán hàng", key: "title-ban-hang", permission: ["admin", "staff"] },

  {
    type: "collapse",
    name: "Hóa đơn",
    key: "hoa-don",
    icon: <Shop size="12px" />,
    route: "/hoa-don",
    noCollapse: true,
    component: <HoaDon />,
    permission: ["admin", "staff"],
  },
  {
    type: "collapse",
    name: "Quản lý xe tải",
    key: "quan-ly-xe",
    icon: <SpaceShip size="12px" />,
    route: "/quan-ly-xe",
    noCollapse: true,
    component: <QuanLyXe />,
    permission: ["admin", "staff"],
  },

  // ─── Section: CRM & Khuyến mãi ──────────────────────────────────────────
  { type: "title", title: "CRM & Khuyến mãi", key: "title-crm", permission: ["admin", "staff"] },
  {
    type: "collapse",
    name: "Khách hàng",
    key: "khach-hang",
    icon: <CustomerSupport size="12px" />,
    route: "/khach-hang",
    noCollapse: true,
    component: <KhachHang />,
    permission: ["admin", "staff"],
  },
  {
    type: "collapse",
    name: "Điểm khách hàng",
    key: "customer-coins",
    icon: <CustomerSupport size="12px" />,
    route: "/customer-coins",
    noCollapse: true,
    component: <CustomerCoins />,
    permission: ["admin", "staff"],
  },
  {
    type: "collapse",
    name: "Lead tiềm năng",
    key: "leads",
    icon: <CustomerSupport size="12px" />,
    route: "/leads",
    noCollapse: true,
    component: <Leads />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Chương trình khuyến mãi",
    key: "khuyen-mai",
    icon: <Document size="12px" />,
    route: "/khuyen-mai",
    noCollapse: true,
    component: <KhuyenMai />,
    permission: ["admin"],
  },

  // ─── Section: Quản trị (admin only) ──────────────────────────────────────
  { type: "title", title: "Quản trị", key: "title-quan-tri", permission: ["admin"] },

  {
    type: "collapse",
    name: "Nhân viên",
    key: "nhan-vien",
    icon: <CustomerSupport size="12px" />,
    route: "/nhan-vien",
    noCollapse: true,
    component: <NhanVien />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Vị trí & tuyến đường",
    key: "sales-routes",
    icon: <SpaceShip size="12px" />,
    route: "/sales-routes",
    noCollapse: true,
    component: <SalesRoutes />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Nhật ký hoạt động",
    key: "audit-logs",
    icon: <Document size="12px" />,
    route: "/audit-logs",
    noCollapse: true,
    component: <AuditLogs />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Sao lưu dữ liệu",
    key: "backup-data",
    icon: <Document size="12px" />,
    route: "/backup-data",
    noCollapse: true,
    component: <BackupData />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Vùng an toàn chứng từ",
    key: "document-safety",
    icon: <Document size="12px" />,
    route: "/document-safety",
    noCollapse: true,
    component: <DocumentSafety />,
    permission: ["admin"],
  },

  {
    type: "collapse",
    name: "Nhà cung cấp",
    key: "nha-cung-cap",
    icon: <CustomerSupport size="12px" />,
    route: "/nha-cung-cap",
    noCollapse: true,
    component: <NhaCungCap />,
    permission: ["admin"],
  },
  {
    type: "collapse",
    name: "Báo cáo",
    key: "bao-cao",
    icon: <Document size="12px" />,
    route: "/bao-cao",
    noCollapse: true,
    component: <BaoCao />,
    permission: ["admin"],
  },
];

export default routes;

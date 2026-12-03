import { createContext, useContext, useEffect, useMemo, useState } from "react";
import Autocomplete from "@mui/material/Autocomplete";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Icon from "@mui/material/Icon";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import { matchPath, useLocation, useNavigate } from "react-router-dom";

const WorkspaceNavigation = createContext({ groups: [], page: {}, openSearch: () => {} });
export const useWorkspaceNavigation = () => useContext(WorkspaceNavigation);

const sections = [
  [
    "Vận hành",
    {
      dashboards: "space_dashboard",
      "staff-home": "home",
      "nghiep-vu-ngay": "today",
      "quick-notes": "sticky_note_2",
    },
  ],
  [
    "Bán hàng & khách hàng",
    {
      "hoa-don": "receipt_long",
      "thu-cong-no": "payments",
      "khach-hang": "groups",
      leads: "person_search",
      "customer-coins": "stars",
      "khuyen-mai": "redeem",
    },
  ],
  [
    "Kho & xe hàng",
    {
      "ton-kho": "inventory_2",
      "quan-ly-xe": "local_shipping",
      "hang-hoa": "category",
      "nhap-kho": "move_to_inbox",
      "warranty-returns": "build_circle",
      "danh-muc": "list_alt",
      "nha-cung-cap": "factory",
    },
  ],
  [
    "Quản trị website",
    {
      "website-admin": "language",
      "website-products": "storefront",
      "website-contents": "article",
    },
  ],
  [
    "Báo cáo & hệ thống",
    {
      "bao-cao": "analytics",
      "nhan-vien": "badge",
      "sales-routes": "route",
      "audit-logs": "history",
      "document-safety": "verified_user",
      "backup-data": "cloud_sync",
    },
  ],
];

const normalize = (value) =>
  String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();

export const matchesWorkspaceItem = (item, query) => {
  const text = normalize([item.label, item.group, item.path].join(" ")).replace(/[-_/]/g, " ");
  return normalize(query)
    .split(/\s+/)
    .every((word) => text.includes(word));
};

function buildGroups(routes, role) {
  const allowed = routes.filter((route) => route.permission?.includes(role));
  const byKey = new Map(allowed.map((route) => [route.key, route]));
  const used = new Set();
  const groups = sections.map(([title, icons]) => ({
    title,
    items: Object.entries(icons).flatMap(([key, icon]) => {
      const route = byKey.get(key);
      if (!route?.route) return [];
      used.add(key);
      return [{ path: route.route, label: route.name, group: title, icon }];
    }),
  }));
  const other = allowed
    .filter((route) => route.type === "collapse" && route.route && !used.has(route.key))
    .map((route) => ({ path: route.route, label: route.name, group: "Khác", icon: "apps" }));
  return [...groups, { title: "Khác", items: other }].filter((group) => group.items.length);
}

export default function WorkspaceNavigationProvider({ routes, role, children }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const groups = useMemo(() => buildGroups(routes, role), [routes, role]);
  const options = useMemo(
    () =>
      groups.flatMap(({ items, title }) => {
        const canCreateInvoice = items.some(({ path }) => path === "/hoa-don");
        return canCreateInvoice
          ? [
              {
                path: "/hoa-don?create=1",
                label: "Tạo hóa đơn",
                group: title,
                icon: "add_shopping_cart",
              },
              ...items,
            ]
          : items;
      }),
    [groups]
  );
  const exactRoute = routes.find(
    (route) => route.route && route.permission?.includes(role) && matchPath(route.route, pathname)
  );
  const parent = options.find(
    (item) => pathname === item.path || pathname.startsWith(`${item.path}/`)
  );
  const page = {
    label: exactRoute?.name || parent?.label || "Phúc Long",
    group: parent?.group,
  };

  useEffect(() => {
    if (!role) return undefined;
    const handleShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [role]);

  const close = () => setOpen(false);
  return (
    <WorkspaceNavigation.Provider value={{ groups, page, openSearch: () => setOpen(true) }}>
      {children}
      {role && open && (
        <Dialog open onClose={close} fullWidth maxWidth="sm" aria-labelledby="bo-search-title">
          <DialogTitle id="bo-search-title" className="bo-search-title">
            Tìm chức năng
            <IconButton aria-label="Đóng tìm kiếm" onClick={close}>
              <Icon>close</Icon>
            </IconButton>
          </DialogTitle>
          <DialogContent>
            <Autocomplete
              options={options}
              openOnFocus
              autoHighlight
              getOptionLabel={(item) => item.label}
              groupBy={(item) => item.group}
              renderOption={(props, item) => (
                <li {...props}>
                  <Icon aria-hidden="true" sx={{ mr: 1.25, fontSize: 20 }}>
                    {item.icon}
                  </Icon>
                  {item.label}
                </li>
              )}
              filterOptions={(items, { inputValue }) =>
                items.filter((item) => matchesWorkspaceItem(item, inputValue))
              }
              noOptionsText="Không tìm thấy chức năng"
              onChange={(_, item) => {
                if (!item) return;
                close();
                navigate(item.path);
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  autoFocus
                  label="Tên chức năng"
                  placeholder="Ví dụ: hóa đơn, tồn kho"
                />
              )}
            />
          </DialogContent>
        </Dialog>
      )}
    </WorkspaceNavigation.Provider>
  );
}

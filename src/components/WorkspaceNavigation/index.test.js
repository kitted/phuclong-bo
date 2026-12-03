import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import WorkspaceNavigationProvider from "./index";

const routes = [
  { key: "staff-home", name: "Bảng tin bán hàng", route: "/staff-home", permission: ["staff"] },
  { key: "hoa-don", name: "Hóa đơn", route: "/hoa-don", permission: ["admin", "staff"] },
  { key: "backup-data", name: "Sao lưu dữ liệu", route: "/backup-data", permission: ["admin"] },
];

function CurrentLocation() {
  const { pathname, search } = useLocation();
  return <span data-testid="location">{pathname + search}</span>;
}

test("searches Vietnamese labels without accents and opens the selected action", async () => {
  render(
    <MemoryRouter initialEntries={["/staff-home"]}>
      <WorkspaceNavigationProvider routes={routes} role="staff">
        <CurrentLocation />
      </WorkspaceNavigationProvider>
    </MemoryRouter>
  );
  fireEvent.keyDown(window, { key: "k", ctrlKey: true });
  const search = await screen.findByRole("combobox", { name: "Tên chức năng" });
  fireEvent.change(search, { target: { value: "tao hoa don" } });
  await screen.findByRole("option", { name: "Tạo hóa đơn" });
  fireEvent.keyDown(search, { key: "Enter" });
  expect(screen.getByTestId("location").textContent).toBe("/hoa-don?create=1");
});

test("staff search excludes admin-only destinations", async () => {
  render(
    <MemoryRouter>
      <WorkspaceNavigationProvider routes={routes} role="staff" />
    </MemoryRouter>
  );
  fireEvent.keyDown(window, { key: "k", metaKey: true });
  const search = await screen.findByRole("combobox", { name: "Tên chức năng" });
  fireEvent.change(search, { target: { value: "sao luu" } });
  expect(await screen.findByText("Không tìm thấy chức năng")).toBeTruthy();
  expect(screen.queryByRole("option", { name: "Sao lưu dữ liệu" })).toBeNull();
});

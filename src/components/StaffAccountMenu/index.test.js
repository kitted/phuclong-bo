import { fireEvent, render, screen } from "@testing-library/react";
import { WorkspaceAppearanceProvider } from "components/WorkspaceAppearance";
import StaffAccountMenu from ".";

jest.mock("react-redux", () => ({ useDispatch: () => jest.fn() }));
jest.mock("react-router-dom", () => ({ useNavigate: () => jest.fn() }));

afterEach(() => window.localStorage.clear());

test("dark account menu uses readable foreground colors without legacy typography overrides", async () => {
  window.localStorage.setItem("phuclong-bo-appearance", "dark");
  render(
    <WorkspaceAppearanceProvider>
      <StaffAccountMenu />
    </WorkspaceAppearanceProvider>
  );
  const trigger = screen.getByRole("button", { name: "Mở menu tài khoản" });
  jest.spyOn(trigger, "getBoundingClientRect").mockReturnValue({
    top: 4,
    left: 4,
    bottom: 44,
    right: 44,
    width: 40,
    height: 40,
  });
  fireEvent.click(trigger);
  const themeLabel = await screen.findByText("Chuyển sang chế độ sáng");
  const passwordLabel = screen.getByText("Đổi mật khẩu");
  const logoutLabel = screen.getByText("Đăng xuất");
  for (const label of [themeLabel, passwordLabel, logoutLabel]) {
    expect(label.classList.contains("MuiListItemText-root")).toBe(true);
  }
  expect(getComputedStyle(themeLabel.closest('[role="menuitem"]')).color).toBe(
    "rgb(232, 242, 255)"
  );
  expect(getComputedStyle(passwordLabel.closest('[role="menuitem"]')).color).toBe(
    "rgb(232, 242, 255)"
  );
  expect(getComputedStyle(logoutLabel.closest('[role="menuitem"]')).color).toBe(
    "rgb(255, 181, 190)"
  );
});

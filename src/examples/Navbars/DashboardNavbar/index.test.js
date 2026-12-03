import { fireEvent, render, screen, within } from "@testing-library/react";
import { SoftUIControllerProvider } from "context";
import DashboardNavbar from ".";

jest.mock("react-redux", () => ({ useSelector: () => true }));
jest.mock("components/NotificationCenter", () => () => null);
jest.mock("components/StaffAccountMenu", () => () => null);
jest.mock("components/WorkspaceAppearance", () => ({ WorkspaceThemeToggle: () => null }));
jest.mock("components/WorkspaceNavigation", () => ({
  useWorkspaceNavigation: () => ({ page: { label: "Tổng quan" }, openSearch: jest.fn() }),
}));

test("sidebar uses a standalone icon button that reverses direction when toggled", () => {
  render(
    <SoftUIControllerProvider>
      <DashboardNavbar />
    </SoftUIControllerProvider>
  );

  const toggle = screen.getByRole("button", { name: "Thu gọn điều hướng" });
  expect(toggle.textContent).toBe("");
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  expect(within(toggle).getByTestId("KeyboardDoubleArrowLeftIcon")).toBeTruthy();

  fireEvent.click(toggle);
  expect(screen.getByRole("button", { name: "Mở điều hướng" })).toBe(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  expect(within(toggle).getByTestId("KeyboardDoubleArrowRightIcon")).toBeTruthy();

  fireEvent.click(toggle);
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
});

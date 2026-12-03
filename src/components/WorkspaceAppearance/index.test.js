import { fireEvent, render, screen } from "@testing-library/react";
import { useTheme } from "@mui/material/styles";
import { WorkspaceAppearanceProvider, WorkspaceThemeToggle } from "./index";

function ThemeSample() {
  return (
    <>
      <WorkspaceThemeToggle />
      <span data-testid="mui-mode">{useTheme().palette.mode}</span>
    </>
  );
}

test("switches the MUI and document themes together and restores the selection", () => {
  window.localStorage.setItem("phuclong-bo-appearance", "light");
  const app = (
    <WorkspaceAppearanceProvider>
      <ThemeSample />
    </WorkspaceAppearanceProvider>
  );
  const view = render(app);
  fireEvent.click(screen.getByRole("button", { name: "Chuyển sang chế độ tối" }));
  expect(screen.getByTestId("mui-mode").textContent).toBe("dark");
  expect(document.documentElement.dataset.boTheme).toBe("dark");
  view.unmount();
  render(app);
  expect(document.documentElement.dataset.boTheme).toBe("dark");
  fireEvent.click(screen.getByRole("button", { name: "Chuyển sang chế độ sáng" }));
  expect(window.localStorage.getItem("phuclong-bo-appearance")).toBe("light");
  window.localStorage.removeItem("phuclong-bo-appearance");
});

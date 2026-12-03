import { render, screen } from "@testing-library/react";
import { WorkspaceAppearanceProvider } from "components/WorkspaceAppearance";
import SoftBox from ".";

test("glyph slots keep their layout but do not render a panel, background or shadow", () => {
  render(
    <WorkspaceAppearanceProvider>
      <SoftBox
        data-testid="glyph"
        surface="glyph"
        width={42}
        bgcolor="#fff"
        shadow="md"
        sx={{ background: "#fff", border: "1px solid #eee" }}
      >
        Icon
      </SoftBox>
    </WorkspaceAppearanceProvider>
  );
  const glyph = screen.getByTestId("glyph");
  const style = getComputedStyle(glyph);
  expect(glyph.hasAttribute("data-bo-panel")).toBe(false);
  expect(style.width).toBe("42px");
  expect(style.background).toBe("none");
  expect(style.boxShadow).toBe("none");
});

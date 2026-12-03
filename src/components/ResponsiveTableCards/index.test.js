import { act, render, screen, waitFor, within } from "@testing-library/react";
import ResponsiveTableCards from ".";

const originalMatchMedia = window.matchMedia;

afterEach(() => {
  window.matchMedia = originalMatchMedia;
});

function mockViewport(matches) {
  const media = {
    matches,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  };
  window.matchMedia = jest.fn(() => media);
  return media;
}

function Sample({ label = "Hàng hóa", rows = ["Dầu nhớt"], keep = false }) {
  return (
    <>
      <ResponsiveTableCards />
      <table data-mobile-table={keep ? "keep" : undefined}>
        <thead>
          <tr>
            <th>{label}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((name) => (
            <tr key={name}>
              <td>{name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

test("does not transform desktop tables and initializes after resizing to compact", () => {
  const media = mockViewport(false);
  render(<Sample />);
  const cell = screen.getByRole("cell");
  expect(cell.hasAttribute("data-label")).toBe(false);

  act(() => {
    media.matches = true;
    media.addEventListener.mock.calls[0][1]();
  });
  expect(cell.getAttribute("data-label")).toBe("Hàng hóa");
});

test("keeps mobile labels in sync with inserted rows and header text changes", async () => {
  mockViewport(true);
  const { rerender } = render(<Sample />);
  expect(screen.getByRole("cell").getAttribute("data-label")).toBe("Hàng hóa");

  rerender(<Sample label="Sản phẩm" rows={["Dầu nhớt", "Bugi"]} />);
  await waitFor(() => {
    for (const cell of within(screen.getByRole("table")).getAllByRole("cell")) {
      expect(cell.getAttribute("data-label")).toBe("Sản phẩm");
    }
  });
});

test("leaves document preview tables intact on compact screens", () => {
  mockViewport(true);
  render(<Sample keep />);
  expect(screen.getByRole("cell").hasAttribute("data-label")).toBe(false);
  expect(screen.getByRole("table").classList.contains("admin-responsive-table")).toBe(false);
});

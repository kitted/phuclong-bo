import { isWorkspacePanel } from "./workspacePanel";

test("includes custom bordered and padded panels with neutral surfaces", () => {
  expect(isWorkspacePanel({ bgcolor: "#f8fafc", border: "1px solid #ddd" })).toBe(true);
  expect(
    isWorkspacePanel({ sx: { bgcolor: "background.paper", p: { xs: 1, md: 2 }, borderRadius: 3 } })
  ).toBe(true);
});

test("skips ordinary layout boxes, colored status badges and image surfaces", () => {
  expect(isWorkspacePanel({ bgcolor: "white", p: 3 })).toBe(false);
  expect(
    isWorkspacePanel({ bgcolor: "#ffd9d9", p: 2, borderRadius: 3, border: "1px solid red" })
  ).toBe(false);
  expect(isWorkspacePanel({ component: "img", bgcolor: "#fff", p: 2, borderRadius: 3 })).toBe(
    false
  );
  expect(isWorkspacePanel({ component: "button", bgcolor: "#fff", p: 2, borderRadius: 3 })).toBe(
    false
  );
});

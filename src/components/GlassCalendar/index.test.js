import { useState } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { SoftUIControllerProvider } from "context";
import { WorkspaceAppearanceProvider } from "components/WorkspaceAppearance";
import SoftInput from "components/SoftInput";

function DateSample() {
  const [value, setValue] = useState("2026-12-03");
  return (
    <>
      <SoftInput type="date" value={value} onChange={(event) => setValue(event.target.value)} />
      <span data-testid="date-value">{value}</span>
    </>
  );
}

function DateTimeSample() {
  const [value, setValue] = useState("2026-12-03T13:45");
  return (
    <>
      <SoftInput
        type="datetime-local"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <span data-testid="date-value">{value}</span>
    </>
  );
}

function MonthSample() {
  const [value, setValue] = useState("2026-12");
  return (
    <>
      <SoftInput type="month" value={value} onChange={(event) => setValue(event.target.value)} />
      <span data-testid="month-value">{value}</span>
    </>
  );
}

test("selects a month and keeps the YYYY-MM value expected by filters", async () => {
  render(
    <WorkspaceAppearanceProvider>
      <SoftUIControllerProvider>
        <MonthSample />
      </SoftUIControllerProvider>
    </WorkspaceAppearanceProvider>
  );
  const trigger = screen.getByRole("button", { name: "Chọn tháng" });
  jest.spyOn(trigger, "getBoundingClientRect").mockReturnValue({
    top: 5,
    left: 5,
    bottom: 25,
    right: 25,
    width: 20,
    height: 20,
  });
  fireEvent.click(trigger);
  const calendar = await screen.findByRole("dialog", { name: "Lịch chọn tháng" });
  fireEvent.click(within(calendar).getByLabelText("11/2026"));
  expect(screen.getByTestId("month-value").textContent).toBe("2026-11");
});

test("updates a controlled date input through the glass calendar with ISO date format", async () => {
  render(
    <WorkspaceAppearanceProvider>
      <SoftUIControllerProvider>
        <DateSample />
      </SoftUIControllerProvider>
    </WorkspaceAppearanceProvider>
  );
  const trigger = screen.getByRole("button", { name: "Chọn ngày" });
  jest.spyOn(trigger, "getBoundingClientRect").mockReturnValue({
    x: 5,
    y: 5,
    top: 5,
    left: 5,
    bottom: 25,
    right: 25,
    width: 20,
    height: 20,
  });
  fireEvent.click(trigger);
  const calendar = await screen.findByRole("dialog", { name: "Lịch chọn ngày" });
  fireEvent.click(within(calendar).getByLabelText("04/12/2026"));
  expect(screen.getByTestId("date-value").textContent).toBe("2026-12-04");
});

test("keeps the current time when changing the day and only applies it after confirmation", async () => {
  render(
    <WorkspaceAppearanceProvider>
      <SoftUIControllerProvider>
        <DateTimeSample />
      </SoftUIControllerProvider>
    </WorkspaceAppearanceProvider>
  );
  const trigger = screen.getByRole("button", { name: "Chọn ngày và giờ" });
  jest.spyOn(trigger, "getBoundingClientRect").mockReturnValue({
    x: 5,
    y: 5,
    top: 5,
    left: 5,
    bottom: 25,
    right: 25,
    width: 20,
    height: 20,
  });
  fireEvent.click(trigger);
  const calendar = await screen.findByRole("dialog", { name: "Lịch chọn ngày và giờ" });
  fireEvent.click(within(calendar).getByLabelText("04/12/2026"));
  expect(screen.getByTestId("date-value").textContent).toBe("2026-12-03T13:45");
  fireEvent.click(within(calendar).getByRole("button", { name: "Áp dụng" }));
  expect(screen.getByTestId("date-value").textContent).toBe("2026-12-04T13:45");
});

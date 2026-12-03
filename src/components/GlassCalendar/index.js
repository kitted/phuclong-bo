import { useMemo, useState } from "react";
import Icon from "@mui/material/Icon";
import IconButton from "@mui/material/IconButton";
import Popover from "@mui/material/Popover";
import Flatpickr from "react-flatpickr";
import { Vietnamese } from "flatpickr/dist/l10n/vn.js";
import "flatpickr/dist/flatpickr.css";
import "flatpickr/dist/plugins/monthSelect/style.css";
import monthSelectPlugin from "flatpickr/dist/plugins/monthSelect/index.js";
import SoftButton from "components/SoftButton";

export default function GlassCalendar({ type, value, min, max, disabled, onSelect }) {
  const [anchor, setAnchor] = useState(null);
  const [draft, setDraft] = useState("");
  const withTime = type === "datetime-local";
  const monthOnly = type === "month";
  const calendarLabel = monthOnly ? "Chọn tháng" : withTime ? "Chọn ngày và giờ" : "Chọn ngày";
  const options = useMemo(
    () => ({
      inline: true,
      disableMobile: true,
      locale: Vietnamese,
      dateFormat: monthOnly ? "Y-m" : withTime ? "Y-m-d\\TH:i" : "Y-m-d",
      plugins: monthOnly ? [monthSelectPlugin({ dateFormat: "Y-m", shorthand: true })] : [],
      enableTime: withTime,
      time_24hr: true,
      minuteIncrement: 1,
      minDate: min || undefined,
      maxDate: max || undefined,
      ariaDateFormat: monthOnly ? "m/Y" : "d/m/Y",
    }),
    [monthOnly, withTime, min, max]
  );

  const choose = (next) => {
    onSelect(next, anchor);
    setAnchor(null);
  };

  return (
    <>
      <IconButton
        type="button"
        size="small"
        className="bo-date-trigger"
        disabled={disabled}
        aria-label={calendarLabel}
        aria-haspopup="dialog"
        aria-expanded={Boolean(anchor)}
        onClick={(event) => {
          setDraft(value || "");
          setAnchor(event.currentTarget);
        }}
      >
        <Icon fontSize="small">calendar_month</Icon>
      </IconButton>
      <Popover
        open={Boolean(anchor)}
        anchorEl={anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        PaperProps={{
          className: "bo-glass-surface bo-calendar-panel",
          role: "dialog",
          "aria-label": `Lịch ${calendarLabel.toLowerCase()}`,
        }}
      >
        {anchor && (
          <>
            <Flatpickr
              options={options}
              value={draft}
              onChange={(_, next) => (withTime ? setDraft(next) : choose(next))}
              render={(_, ref) => (
                <input ref={ref} className="bo-calendar-value" tabIndex={-1} aria-hidden="true" />
              )}
            />
            {withTime && (
              <div className="bo-calendar-actions">
                <SoftButton size="small" variant="text" onClick={() => setAnchor(null)}>
                  Hủy
                </SoftButton>
                <SoftButton
                  size="small"
                  color="info"
                  variant="gradient"
                  disabled={!draft}
                  onClick={() => choose(draft)}
                >
                  Áp dụng
                </SoftButton>
              </div>
            )}
          </>
        )}
      </Popover>
    </>
  );
}

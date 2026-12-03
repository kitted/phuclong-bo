const backgroundKeys = new Set(["background", "backgroundColor", "bgcolor"]);
const borderKeys = new Set([
  "border",
  "borderBottom",
  "borderTop",
  "borderLeft",
  "borderRight",
  "borderColor",
]);

function adaptColor(value, foreground) {
  if (typeof value !== "string") return value;
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value);
  if (!match) return value;
  const hex =
    match[1].length === 3 ? [...match[1]].map((digit) => digit.repeat(2)).join("") : match[1];
  const rgb = hex.match(/../g).map((channel) => parseInt(channel, 16));
  const [r, g, b] = rgb;
  const luminance = r * 0.2126 + g * 0.7152 + b * 0.0722;
  const neutral = Math.max(...rgb) - Math.min(...rgb) < 34;
  if (foreground) {
    if (luminance >= 155) return value;
    if (neutral) return "var(--bo-ink)";
    return `rgb(${rgb.map((channel) => Math.round(channel * 0.45 + 255 * 0.55)).join(", ")})`;
  }
  if (luminance < 212) return value;
  if (neutral) return luminance > 246 ? "var(--bo-surface)" : "var(--bo-surface-raised)";
  return `rgb(${rgb
    .map((channel, index) =>
      Math.max(0, Math.round([16, 27, 43][index] + (channel - 220) * 0.55 + 18))
    )
    .join(", ")})`;
}

function adaptStyle(value, key) {
  if (typeof value === "string") {
    if (key === "color") return adaptColor(value, true);
    if (backgroundKeys.has(key)) return adaptColor(value, false);
    if (borderKeys.has(key)) {
      return value.replace(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi, (color) =>
        adaptColor(color, false) === color ? color : "var(--bo-line)"
      );
    }
    return value;
  }
  if (Array.isArray(value)) return value.map((item) => adaptStyle(item, key));
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value).map(([name, item]) => [
      name,
      adaptStyle(
        item,
        key === "color" || backgroundKeys.has(key) || borderKeys.has(key) ? key : name
      ),
    ])
  );
}

export function workspaceColor(theme, value, foreground = false) {
  return theme.palette.mode === "dark" ? adaptColor(value, foreground) : value;
}

export function workspaceSx(sx) {
  if (!sx) return sx;
  if (Array.isArray(sx)) return sx.map(workspaceSx);
  return (theme) => {
    const value = typeof sx === "function" ? sx(theme) : sx;
    return theme.palette.mode === "dark" ? adaptStyle(value) : value;
  };
}

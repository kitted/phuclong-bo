const panelColors = new Set([
  "background.paper",
  "background.default",
  "white",
  "grey-100",
  "var(--bo-surface)",
  "var(--bo-surface-raised)",
]);
const nonPanelTags = new Set(["button", "a", "input", "label", "img", "iframe", "canvas", "svg"]);

function isNeutralSurface(value) {
  if (panelColors.has(value)) return true;
  if (typeof value !== "string") return false;
  const match = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(value);
  if (!match) return false;
  const hex = match[1].length === 3 ? match[1].replace(/(.)/g, "$1$1") : match[1];
  const channels = hex.match(/../g).map((channel) => Number.parseInt(channel, 16));
  return Math.min(...channels) >= 226 && Math.max(...channels) - Math.min(...channels) <= 29;
}

function hasValue(value, matches) {
  if (Array.isArray(value)) return value.some((item) => hasValue(item, matches));
  if (value && typeof value === "object")
    return Object.values(value).some((item) => hasValue(item, matches));
  return matches(value);
}

const hasPadding = (value) => hasValue(value, (item) => typeof item === "number" && item >= 1.5);
const hasBoundary = (value) =>
  hasValue(value, (item) => Boolean(item) && item !== "none" && item !== "0");

export function isWorkspacePanel({
  component,
  variant,
  bgColor,
  bgcolor,
  borderRadius,
  shadow,
  sx,
  ...props
}) {
  if (variant === "gradient" || nonPanelTags.has(component) || props.role === "button")
    return false;
  const styles = Object.assign(
    {},
    ...(Array.isArray(sx) ? sx : [sx]).filter((value) => value && typeof value === "object")
  );
  const fill = styles.bgcolor ?? styles.backgroundColor ?? styles.background ?? bgcolor ?? bgColor;
  if (!hasValue(fill, isNeutralSurface)) return false;

  const raised = [props.border, styles.border, props.boxShadow, styles.boxShadow, shadow].some(
    hasBoundary
  );
  const framed =
    hasBoundary(styles.borderRadius ?? borderRadius) &&
    [
      props.p,
      props.px,
      props.py,
      props.padding,
      styles.p,
      styles.px,
      styles.py,
      styles.padding,
    ].some(hasPadding);
  return raised || framed;
}

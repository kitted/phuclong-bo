import { forwardRef } from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// Custom styles for SoftBox
import SoftBoxRoot from "components/SoftBox/SoftBoxRoot";
import { workspaceSx } from "assets/theme/workspaceSx";
import { isWorkspacePanel } from "assets/theme/workspacePanel";

const SoftBox = forwardRef(
  (
    { variant, bgColor, color, opacity, borderRadius, shadow, sx, bgcolor, surface, ...rest },
    ref
  ) => (
    <SoftBoxRoot
      {...rest}
      data-bo-control={rest.component === "button" ? "" : undefined}
      data-bo-panel={
        surface === "solid" || surface === "glyph"
          ? undefined
          : surface ||
            (isWorkspacePanel({ ...rest, variant, bgColor, bgcolor, borderRadius, shadow, sx })
              ? "glass"
              : undefined)
      }
      sx={[
        ...(bgcolor === undefined ? [] : [workspaceSx({ bgcolor })]),
        ...(Array.isArray(sx) ? workspaceSx(sx) : sx ? [workspaceSx(sx)] : []),
        ...(surface === "glyph"
          ? [{ background: "none", boxShadow: "none", borderColor: "transparent", flexShrink: 0 }]
          : []),
      ]}
      ref={ref}
      ownerState={{ variant, bgColor, color, opacity, borderRadius, shadow }}
    />
  )
);

// Setting default values for the props of SoftBox
SoftBox.defaultProps = {
  variant: "contained",
  bgColor: "transparent",
  color: "dark",
  opacity: 1,
  borderRadius: "none",
  shadow: "none",
};

// Typechecking props for the SoftBox
SoftBox.propTypes = {
  variant: PropTypes.oneOf(["contained", "gradient"]),
  bgColor: PropTypes.string,
  color: PropTypes.string,
  opacity: PropTypes.number,
  borderRadius: PropTypes.string,
  shadow: PropTypes.string,
  surface: PropTypes.oneOf(["glass", "featured", "solid", "glyph"]),
};

export default SoftBox;

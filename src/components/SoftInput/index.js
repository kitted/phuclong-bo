import { forwardRef } from "react";

// prop-types is a library for typechecking of props
import PropTypes from "prop-types";

// Custom styles for SoftInput
import SoftInputRoot from "components/SoftInput/SoftInputRoot";
import SoftInputWithIconRoot from "components/SoftInput/SoftInputWithIconRoot";
import SoftInputIconBoxRoot from "components/SoftInput/SoftInputIconBoxRoot";
import SoftInputIconRoot from "components/SoftInput/SoftInputIconRoot";

// Soft UI Dashboard PRO React contexts
import { useSoftUIController } from "context";
import GlassCalendar from "components/GlassCalendar";

function pickNativeDate(value, anchor, type) {
  const input = anchor?.closest(".bo-date-field")?.querySelector(`input[type="${type}"]`);
  if (!input) return;
  const current = input.value;
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
  setValue.call(input, value);
  if (!input.validity.valid) {
    setValue.call(input, current);
    return;
  }
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

const SoftInput = forwardRef(({ size, icon, error, success, disabled, ...rest }, ref) => {
  let template;
  const [controller] = useSoftUIController();
  const { direction } = controller;
  const iconDirection = icon?.direction;
  const calendar = ["date", "datetime-local", "month"].includes(rest.type) && !rest.endAdornment;

  if (icon?.component && icon.direction === "left") {
    template = (
      <SoftInputWithIconRoot
        ref={ref}
        className="bo-input-shell"
        data-bo-field={disabled ? "disabled" : error ? "error" : success ? "success" : undefined}
        ownerState={{ error, success, disabled }}
      >
        <SoftInputIconBoxRoot ownerState={{ size }}>
          <SoftInputIconRoot fontSize="small" ownerState={{ size }}>
            {icon.component}
          </SoftInputIconRoot>
        </SoftInputIconBoxRoot>
        <SoftInputRoot
          {...rest}
          className={["bo-input-inner", rest.className].filter(Boolean).join(" ")}
          disabled={disabled}
          ownerState={{ size, error, success, iconDirection, direction, disabled }}
        />
      </SoftInputWithIconRoot>
    );
  } else if (icon?.component && icon.direction === "right") {
    template = (
      <SoftInputWithIconRoot
        ref={ref}
        className="bo-input-shell"
        data-bo-field={disabled ? "disabled" : error ? "error" : success ? "success" : undefined}
        ownerState={{ error, success, disabled }}
      >
        <SoftInputRoot
          {...rest}
          className={["bo-input-inner", rest.className].filter(Boolean).join(" ")}
          disabled={disabled}
          ownerState={{ size, error, success, iconDirection, direction, disabled }}
        />
        <SoftInputIconBoxRoot ownerState={{ size }}>
          <SoftInputIconRoot fontSize="small" ownerState={{ size }}>
            {icon.component}
          </SoftInputIconRoot>
        </SoftInputIconBoxRoot>
      </SoftInputWithIconRoot>
    );
  } else {
    template = (
      <SoftInputRoot
        {...rest}
        ref={ref}
        disabled={disabled}
        className={[rest.className, calendar && "bo-date-field"].filter(Boolean).join(" ")}
        endAdornment={
          calendar ? (
            <GlassCalendar
              type={rest.type}
              value={rest.value ?? rest.defaultValue}
              min={rest.inputProps?.min}
              max={rest.inputProps?.max}
              disabled={disabled || rest.readOnly || rest.inputProps?.readOnly}
              onSelect={(value, anchor) => pickNativeDate(value, anchor, rest.type)}
            />
          ) : (
            rest.endAdornment
          )
        }
        data-bo-mark={error || success ? "" : undefined}
        data-bo-field={error ? "error" : success ? "success" : undefined}
        ownerState={{ size, error, success, disabled }}
      />
    );
  }

  return template;
});

// Setting default values for the props of SoftInput
SoftInput.defaultProps = {
  size: "medium",
  icon: {
    component: false,
    direction: "none",
  },
  error: false,
  success: false,
  disabled: false,
};

// Typechecking props for the SoftInput
SoftInput.propTypes = {
  size: PropTypes.oneOf(["small", "medium", "large"]),
  icon: PropTypes.shape({
    component: PropTypes.oneOfType([PropTypes.node, PropTypes.bool]),
    direction: PropTypes.oneOf(["none", "left", "right"]),
  }),
  error: PropTypes.bool,
  success: PropTypes.bool,
  disabled: PropTypes.bool,
};

export default SoftInput;

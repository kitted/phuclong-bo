import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { keyframes } from "@emotion/react";

const pulse = keyframes`
  50% { opacity: .4; }
`;

export default function RegionLoadingState({ label, minHeight, rows }) {
  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        position: "relative",
        minHeight,
        width: "100%",
        overflow: "hidden",
        px: { xs: 1.5, sm: 2.5 },
        py: 2.5,
        bgcolor: "var(--bo-surface, #f8fafc)",
        borderRadius: "var(--bo-radius-panel, 16px)",
      }}
    >
      <Box display="grid" gap={1.25} aria-hidden="true">
        {Array.from({ length: rows }).map((_, index) => (
          <Box
            key={index}
            sx={{
              height: index === 0 ? 38 : 48,
              width: index === 0 ? "68%" : "100%",
              borderRadius: 1.5,
              bgcolor: "var(--bo-selected, #edf1f5)",
            }}
          />
        ))}
      </Box>
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            px: 1.75,
            py: 1,
            borderRadius: 4,
            bgcolor: "var(--bo-surface, #fff)",
            border: "1px solid var(--bo-line, #dbe5ee)",
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Box
            aria-hidden="true"
            sx={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              bgcolor: "var(--bo-accent, #1755a2)",
              "@media (prefers-reduced-motion: no-preference)": {
                animation: `${pulse} 1.2s ease-in-out infinite`,
              },
            }}
          />
          <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: "var(--bo-ink, #31506d)" }}>
            {label}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

RegionLoadingState.defaultProps = {
  label: "Đang tải dữ liệu...",
  minHeight: 240,
  rows: 4,
};

RegionLoadingState.propTypes = {
  label: PropTypes.string,
  minHeight: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  rows: PropTypes.number,
};

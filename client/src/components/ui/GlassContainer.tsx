
import Box, { type BoxProps } from "@mui/material/Box";
import { styled } from "@mui/material/styles";

const StyledGlassContainer = styled(Box)({
  width: "100%",
  padding: "24px",
  borderRadius: 24,
  background: "rgba(21, 21, 38, 0.55)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "1px solid rgba(255, 255, 255, 0.08)",
});

export default function GlassContainer(props: BoxProps) {
  return <StyledGlassContainer {...props} />;
}

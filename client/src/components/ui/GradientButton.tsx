
import Button, { type ButtonProps } from "@mui/material/Button";
import { styled } from "@mui/material/styles";

const StyledGradientButton = styled(Button)({
  borderRadius: 12,
  padding: "11px 24px",
  fontWeight: 700,
  color: "#FFFFFF",
  background: "linear-gradient(135deg, #FF6B35, #FF477E)",
  boxShadow: "0 6px 22px rgba(255, 107, 53, 0.25)",
  textTransform: "none",
  transition: "all 0.25s ease",

  "&:hover": {
    background: "linear-gradient(135deg, #FF8558, #FF6593)",
    boxShadow: "0 10px 28px rgba(255, 71, 126, 0.30)",
    transform: "translateY(-2px)",
  },

  "&:active": {
    transform: "scale(0.98)",
  },

  "&.Mui-disabled": {
    color: "rgba(255,255,255,0.45)",
    background: "rgba(255,255,255,0.10)",
  },
});

export default function GradientButton(props: ButtonProps) {
  return <StyledGradientButton {...props} />;
}

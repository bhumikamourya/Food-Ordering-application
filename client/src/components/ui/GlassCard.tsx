
import Card, { type CardProps } from "@mui/material/Card";
import { styled } from "@mui/material/styles";

const StyledGlassCard = styled(Card)(({ theme }) => ({
  background: "rgba(255, 255, 255, 0.055)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: "1px solid rgba(255, 255, 255, 0.10)",
  borderRadius: 20,
  boxShadow: "0 12px 40px rgba(0, 0, 0, 0.25)",
  backgroundImage: "none",
  transition: "all 0.3s ease",

  "&:hover": {
    borderColor: "rgba(255, 107, 53, 0.35)",
    transform: "translateY(-4px)",
    boxShadow: "0 16px 45px rgba(255, 107, 53, 0.10)",
  },

  [theme.breakpoints.down("sm")]: {
    borderRadius: 16,
  },
}));

export default function GlassCard(props: CardProps) {
  return <StyledGlassCard {...props} />;
}

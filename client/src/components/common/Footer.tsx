import { Box, Container, Divider, Link as MuiLink, Typography } from "@mui/material";
import { Link } from "react-router";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 8,
        pt: 6,
        pb: 4,
        borderTop: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(11,11,20,0.65)",
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "2fr 1fr 1fr 1fr" },
            gap: 4,
            mb: 4,
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 900, letterSpacing: "-1px", mb: 1 }}>
              Foodie<span style={{ color: "#FF6B35" }}>.</span>
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 320 }}>
              Freshly cooked meals from our kitchen to your doorstep — fast delivery, honest
              ingredients, and bold flavours every single time.
            </Typography>
          </Box>

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1.5 }}>
              Explore
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <MuiLink component={Link} to="/" color="text.secondary" underline="hover">
                Home
              </MuiLink>
              <MuiLink component={Link} to="/menu" color="text.secondary" underline="hover">
                Full Menu
              </MuiLink>
              <MuiLink component={Link} to="/orders" color="text.secondary" underline="hover">
                Track Orders
              </MuiLink>
              <MuiLink component={Link} to="/about" color="text.secondary" underline="hover">
                Our Story
              </MuiLink>
            </Box>
          </Box>

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1.5 }}>
              Promo Codes
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
              <Typography variant="body2" color="text.secondary">
                <strong style={{ color: "#FFC857" }}>FOODIE20</strong> — 20% off ₹299+
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong style={{ color: "#FFC857" }}>WELCOME100</strong> — ₹100 off ₹449+
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong style={{ color: "#FFC857" }}>FREEDEL</strong> — Free delivery
              </Typography>
            </Box>
          </Box>

          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1.5 }}>
              Kitchen Hours
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Mon – Sun: 10:00 AM – 11:30 PM
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              support@foodie.app
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 2.5 }} />
        <Typography variant="caption" color="text.secondary" sx={{ display: "block", textAlign: "center" }}>
          © {new Date().getFullYear()} Foodie. Crafted with love & bold spices.
        </Typography>
      </Container>
    </Box>
  );
}
import { useState } from "react";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import RestaurantMenuRoundedIcon from "@mui/icons-material/RestaurantMenuRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import AdminPanelSettingsRoundedIcon from "@mui/icons-material/AdminPanelSettingsRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { Link, useLocation, useNavigate } from "react-router";

import { useCart } from "../../store/CartContext";
import { useAuth } from "../../store/AuthContext";
import { useToast } from "../../store/ToastContext";

const navLinks = [
  { label: "Home", to: "/", icon: <HomeRoundedIcon /> },
  { label: "Menu", to: "/menu", icon: <RestaurantMenuRoundedIcon /> },
  { label: "Orders", to: "/orders", icon: <ReceiptLongRoundedIcon /> },
  { label: "About", to: "/about", icon: <InfoOutlinedIcon /> },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems, setDrawerOpen } = useCart();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { showToast } = useToast();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleLogout = () => {
    setAnchorEl(null);
    setMobileOpen(false);
    logout();
    showToast("Signed out successfully", "info");
    navigate("/");
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "rgba(11, 11, 20, 0.80)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            minHeight: 74,
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          {/* Brand */}
          <Box
            component={Link}
            to="/"
            sx={{ display: "flex", flexDirection: "column", textDecoration: "none" }}
          >
            <Typography
              variant="h5"
              sx={{
                fontWeight: 900,
                letterSpacing: "-1.2px",
                color: "#F7F5FA",
                lineHeight: 1.1,
              }}
            >
              Foodie<span style={{ color: "#FF6B35" }}>.</span>
            </Typography>
            <Typography
              variant="caption"
              sx={{
                fontSize: 10,
                letterSpacing: 1.8,
                color: "text.secondary",
                display: { xs: "none", sm: "block" },
              }}
            >
              GOOD FOOD. GOOD MOOD.
            </Typography>
          </Box>

          {/* Desktop nav links */}
          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 }}>
            {navLinks.map((link) => {
              const active =
                link.to === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(link.to);
              return (
                <Button
                  key={link.to}
                  component={Link}
                  to={link.to}
                  color="inherit"
                  sx={{
                    px: 2,
                    borderRadius: 3,
                    color: active ? "#FF6B35" : "text.secondary",
                    fontWeight: active ? 800 : 600,
                    backgroundColor: active ? "rgba(255,107,53,0.10)" : "transparent",
                    "&:hover": {
                      color: "#F7F5FA",
                      backgroundColor: "rgba(255,255,255,0.06)",
                    },
                  }}
                >
                  {link.label}
                </Button>
              );
            })}
            {isAdmin && (
              <Button
                component={Link}
                to="/admin"
                color="inherit"
                startIcon={<AdminPanelSettingsRoundedIcon />}
                sx={{
                  px: 2,
                  borderRadius: 3,
                  color: location.pathname.startsWith("/admin") ? "#FF6B35" : "#FFC857",
                  fontWeight: 700,
                  backgroundColor: location.pathname.startsWith("/admin")
                    ? "rgba(255,107,53,0.12)"
                    : "rgba(255,200,87,0.08)",
                }}
              >
                Admin
              </Button>
            )}
          </Box>

          {/* Actions */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
            <IconButton
              aria-label={`Shopping cart, ${totalItems} items`}
              onClick={() => setDrawerOpen(true)}
              sx={{
                width: 44,
                height: 44,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.05)",
              }}
            >
              <Badge badgeContent={totalItems} color="secondary">
                <ShoppingBagOutlinedIcon fontSize="small" />
              </Badge>
            </IconButton>

            {isAuthenticated && user ? (
              <>
                <IconButton
                  onClick={(e) => setAnchorEl(e.currentTarget)}
                  sx={{ p: 0.5, border: "1px solid rgba(255,255,255,0.12)" }}
                  aria-label="Account menu"
                >
                  <Avatar
                    sx={{
                      width: 34,
                      height: 34,
                      fontSize: 14,
                      fontWeight: 800,
                      background: "linear-gradient(135deg, #FF6B35, #FF477E)",
                    }}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </Avatar>
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={() => setAnchorEl(null)}
                  slotProps={{
                    paper: {
                      sx: {
                        mt: 1,
                        minWidth: 210,
                        borderRadius: 3,
                        backgroundColor: "#151526",
                        border: "1px solid rgba(255,255,255,0.1)",
                      },
                    },
                  }}
                >
                  <Box sx={{ px: 2, py: 1.25 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                      {user.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {user.email}
                    </Typography>
                  </Box>
                  <Divider />
                  <MenuItem
                    onClick={() => {
                      setAnchorEl(null);
                      navigate("/profile");
                    }}
                  >
                    <ListItemIcon>
                      <PersonRoundedIcon fontSize="small" />
                    </ListItemIcon>
                    Profile & Addresses
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      setAnchorEl(null);
                      navigate("/orders");
                    }}
                  >
                    <ListItemIcon>
                      <ReceiptLongRoundedIcon fontSize="small" />
                    </ListItemIcon>
                    My Orders
                  </MenuItem>
                  {isAdmin && (
                    <MenuItem
                      onClick={() => {
                        setAnchorEl(null);
                        navigate("/admin");
                      }}
                    >
                      <ListItemIcon>
                        <AdminPanelSettingsRoundedIcon fontSize="small" sx={{ color: "#FFC857" }} />
                      </ListItemIcon>
                      Admin Console
                    </MenuItem>
                  )}
                  <Divider />
                  <MenuItem onClick={handleLogout} sx={{ color: "#FF477E" }}>
                    <ListItemIcon>
                      <LogoutRoundedIcon fontSize="small" sx={{ color: "#FF477E" }} />
                    </ListItemIcon>
                    Sign Out
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Button
                component={Link}
                to="/login"
                variant="contained"
                size="small"
                sx={{ display: { xs: "none", sm: "inline-flex" }, borderRadius: 3, px: 2.5 }}
              >
                Sign In
              </Button>
            )}

            <IconButton
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              sx={{ display: { xs: "flex", md: "none" } }}
            >
              <MenuRoundedIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              backgroundColor: "#0F0F1C",
              borderLeft: "1px solid rgba(255,255,255,0.08)",
              p: 2,
            },
          },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 900 }}>
            Foodie<span style={{ color: "#FF6B35" }}>.</span>
          </Typography>
          <IconButton onClick={() => setMobileOpen(false)}>
            <CloseRoundedIcon />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 1.5 }} />
        <List>
          {navLinks.map((link) => (
            <ListItemButton
              key={link.to}
              component={Link}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              selected={location.pathname === link.to}
              sx={{ borderRadius: 2, mb: 0.5 }}
            >
              <ListItemIcon sx={{ minWidth: 38 }}>{link.icon}</ListItemIcon>
              <ListItemText primary={link.label} />
            </ListItemButton>
          ))}
          {isAuthenticated ? (
            <>
              <ListItemButton
                component={Link}
                to="/profile"
                onClick={() => setMobileOpen(false)}
                sx={{ borderRadius: 2, mb: 0.5 }}
              >
                <ListItemIcon sx={{ minWidth: 38 }}>
                  <PersonRoundedIcon />
                </ListItemIcon>
                <ListItemText primary="Profile" />
              </ListItemButton>
              {isAdmin && (
                <ListItemButton
                  component={Link}
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  sx={{ borderRadius: 2, mb: 0.5 }}
                >
                  <ListItemIcon sx={{ minWidth: 38 }}>
                    <AdminPanelSettingsRoundedIcon sx={{ color: "#FFC857" }} />
                  </ListItemIcon>
                  <ListItemText primary="Admin Console" />
                </ListItemButton>
              )}
              <Divider sx={{ my: 1.5 }} />
              <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: "#FF477E" }}>
                <ListItemIcon sx={{ minWidth: 38 }}>
                  <LogoutRoundedIcon sx={{ color: "#FF477E" }} />
                </ListItemIcon>
                <ListItemText primary="Sign Out" />
              </ListItemButton>
            </>
          ) : (
            <Button
              component={Link}
              to="/login"
              fullWidth
              variant="contained"
              onClick={() => setMobileOpen(false)}
              sx={{ mt: 2 }}
            >
              Sign In
            </Button>
          )}
        </List>
      </Drawer>
    </AppBar>
  );
}
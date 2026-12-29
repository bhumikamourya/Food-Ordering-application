import {
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  LinearProgress,
  Typography,
} from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useNavigate } from "react-router";

import { useCart } from "../../store/CartContext";
import { GradientButton } from "../ui";

const FREE_DELIVERY_THRESHOLD = 399;

export default function CartDrawer() {
  const navigate = useNavigate();
  const {
    items,
    drawerOpen,
    setDrawerOpen,
    subtotal,
    deliveryFee,
    updateQuantity,
    removeItem,
    totalItems,
  } = useCart();

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const goCheckout = () => {
    setDrawerOpen(false);
    navigate("/cart");
  };

  return (
    <Drawer
      anchor="right"
      open={drawerOpen}
      onClose={() => setDrawerOpen(false)}
      slotProps={{
        paper: {
          sx: {
            width: { xs: "100%", sm: 410 },
            backgroundColor: "#0F0F1C",
            borderLeft: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            flexDirection: "column",
          },
        },
      }}
    >
      <Box sx={{ p: 2.5, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
          <ShoppingBagOutlinedIcon sx={{ color: "#FF6B35" }} />
          <Typography variant="h6" sx={{ fontWeight: 800 }}>
            Your Cart ({totalItems})
          </Typography>
        </Box>
        <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close cart">
          <CloseRoundedIcon />
        </IconButton>
      </Box>

      {items.length > 0 && (
        <Box sx={{ px: 2.5, pb: 2 }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.75 }}>
            {remaining > 0
              ? `Add ₹${remaining} more for FREE delivery`
              : "You unlocked FREE doorstep delivery!"}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 6,
              borderRadius: 4,
              backgroundColor: "rgba(255,255,255,0.08)",
              "& .MuiLinearProgress-bar": {
                borderRadius: 4,
                background:
                  remaining === 0
                    ? "#42D6A4"
                    : "linear-gradient(90deg, #FF6B35, #FF477E)",
              },
            }}
          />
        </Box>
      )}

      <Divider />

      <Box sx={{ flex: 1, overflowY: "auto", p: 2.5 }}>
        {items.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 10 }}>
            <ShoppingBagOutlinedIcon sx={{ fontSize: 56, color: "text.secondary", mb: 2 }} />
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
              Your cart is empty
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Explore our menu and add your favourite dishes.
            </Typography>
            <Button
              variant="outlined"
              onClick={() => {
                setDrawerOpen(false);
                navigate("/menu");
              }}
            >
              Browse Menu
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {items.map((item) => {
              const addOnTotal = item.addOns.reduce((s, a) => s + a.price, 0);
              const unitTotal = item.price + addOnTotal;
              return (
                <Box
                  key={item.cartKey}
                  sx={{
                    display: "flex",
                    gap: 1.5,
                    p: 1.5,
                    borderRadius: 3,
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <Box
                    component="img"
                    src={item.image}
                    alt={item.title}
                    sx={{ width: 68, height: 68, borderRadius: 2, objectFit: "cover", flexShrink: 0 }}
                  />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700 }} noWrap>
                        {item.title}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() => removeItem(item.cartKey)}
                        sx={{ p: 0.25, color: "text.secondary" }}
                        aria-label="Remove item"
                      >
                        <DeleteOutlineRoundedIcon fontSize="small" />
                      </IconButton>
                    </Box>

                    {item.addOns.length > 0 && (
                      <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                        + {item.addOns.map((a) => a.name).join(", ")}
                      </Typography>
                    )}

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mt: 1,
                      }}
                    >
                      <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                        ₹{unitTotal * item.quantity}
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          borderRadius: 2,
                          border: "1px solid rgba(255,255,255,0.14)",
                        }}
                      >
                        <IconButton
                          size="small"
                          onClick={() => updateQuantity(item.cartKey, -1)}
                          sx={{ p: 0.4 }}
                        >
                          <RemoveRoundedIcon fontSize="small" />
                        </IconButton>
                        <Typography sx={{ px: 1, fontWeight: 700, fontSize: 13 }}>
                          {item.quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          onClick={() => updateQuantity(item.cartKey, 1)}
                          sx={{ p: 0.4 }}
                        >
                          <AddRoundedIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        )}
      </Box>

      {items.length > 0 && (
        <Box sx={{ p: 2.5, borderTop: "1px solid rgba(255,255,255,0.08)", background: "#121222" }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.75 }}>
            <Typography variant="body2" color="text.secondary">
              Subtotal
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              ₹{subtotal}
            </Typography>
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Delivery
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontWeight: 700, color: deliveryFee === 0 ? "#42D6A4" : "inherit" }}
            >
              {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
            </Typography>
          </Box>
          <GradientButton
            fullWidth
            size="large"
            endIcon={<ArrowForwardRoundedIcon />}
            onClick={goCheckout}
          >
            Checkout • ₹{subtotal + deliveryFee}
          </GradientButton>
        </Box>
      )}
    </Drawer>
  );
}
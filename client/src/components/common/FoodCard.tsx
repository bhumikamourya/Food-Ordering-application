import { Box, Button, Chip, IconButton, Typography } from "@mui/material";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import { useNavigate } from "react-router";

import { GlassCard } from "../ui";
import { useCart } from "../../store/CartContext";
import { useAuth } from "../../store/AuthContext";
import { useToast } from "../../store/ToastContext";
import type { FoodItem } from "../../types";

interface FoodCardProps {
  food: FoodItem;
}

export default function FoodCard({ food }: FoodCardProps) {
  const navigate = useNavigate();
  const { addToCart, getFoodQuantity, decrementFood } = useCart();
  const { user, isAuthenticated, toggleFavorite } = useAuth();
  const { showToast } = useToast();

  const quantity = getFoodQuantity(food._id);
  const isFav = Boolean(user?.favorites?.includes(food._id));

  const handleFavorite = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      showToast("Please sign in to save favourites", "info");
      navigate("/login");
      return;
    }
    try {
      const added = await toggleFavorite(food._id);
      showToast(added ? "Added to favourites" : "Removed from favourites", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Could not update favourite", "error");
    }
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!food.inStock) return;
    addToCart(food);
    showToast(`${food.title} added to cart`, "success");
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.stopPropagation();
    decrementFood(food._id);
  };

  return (
    <GlassCard
      onClick={() => navigate(`/food/${food._id}`)}
      sx={{
        p: 1.5,
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
        borderRadius: 4,
        opacity: food.inStock ? 1 : 0.65,
        "&:hover .food-image": {
          transform: "scale(1.06)",
        },
      }}
    >
      {/* Image */}
      <Box
        sx={{
          height: 200,
          borderRadius: 3,
          overflow: "hidden",
          position: "relative",
          mb: 1.75,
          backgroundColor: "#1a1a2e",
        }}
      >
        <Box
          component="img"
          className="food-image"
          src={food.Image}
          alt={food.title}
          loading="lazy"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.45s ease",
          }}
        />

        {food.tag && (
          <Chip
            size="small"
            label={food.tag}
            sx={{
              position: "absolute",
              top: 10,
              left: 10,
              color: "#fff",
              fontWeight: 700,
              fontSize: 11,
              background: "rgba(11,11,20,0.75)",
              backdropFilter: "blur(10px)",
            }}
          />
        )}

        <IconButton
          size="small"
          aria-label={isFav ? "Remove from favourites" : "Add to favourites"}
          onClick={handleFavorite}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            color: isFav ? "#FF477E" : "#FFFFFF",
            background: "rgba(11,11,20,0.65)",
            backdropFilter: "blur(10px)",
            "&:hover": { background: "rgba(11,11,20,0.9)" },
          }}
        >
          {isFav ? <FavoriteRoundedIcon fontSize="small" /> : <FavoriteBorderRoundedIcon fontSize="small" />}
        </IconButton>

        <Box
          sx={{
            position: "absolute",
            bottom: 10,
            right: 10,
            px: 1,
            py: 0.4,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            gap: 0.4,
            background: "rgba(11,11,20,0.82)",
            backdropFilter: "blur(10px)",
          }}
        >
          <StarRoundedIcon sx={{ color: "#FFC857", fontSize: 16 }} />
          <Typography variant="caption" sx={{ fontWeight: 800, color: "#fff" }}>
            {food.rating?.toFixed(1) ?? "4.6"}
          </Typography>
        </Box>
      </Box>

      {/* Veg / Non-Veg dot + Category */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.75 }}>
        <Box
          sx={{
            width: 14,
            height: 14,
            borderRadius: "3px",
            border: `1.5px solid ${food.isVeg ? "#42D6A4" : "#FF477E"}`,
            display: "grid",
            placeItems: "center",
            flexShrink: 0,
          }}
        >
          <Box
            sx={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor: food.isVeg ? "#42D6A4" : "#FF477E",
            }}
          />
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
          {food.category}
        </Typography>
        <Box sx={{ ml: "auto", display: "flex", alignItems: "center", gap: 0.4 }}>
          <AccessTimeRoundedIcon sx={{ fontSize: 14, color: "text.secondary" }} />
          <Typography variant="caption" color="text.secondary">
            {food.deliveryTime}
          </Typography>
        </Box>
      </Box>

      <Typography
        variant="h6"
        sx={{
          fontWeight: 800,
          fontSize: "1.05rem",
          lineHeight: 1.3,
          mb: 0.5,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {food.title}
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
          minHeight: 44,
          mb: 2,
        }}
      >
        {food.Description}
      </Typography>

      {/* Price & Add/Stepper */}
      <Box
        sx={{
          mt: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 900 }}>
          ₹{food.Price}
        </Typography>

        {!food.inStock ? (
          <Chip label="Out of stock" size="small" color="error" variant="outlined" />
        ) : quantity > 0 ? (
          <Box
            onClick={(e) => e.stopPropagation()}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              borderRadius: 3,
              background: "linear-gradient(135deg, #FF6B35, #FF477E)",
              px: 0.5,
              py: 0.25,
            }}
          >
            <IconButton size="small" onClick={handleDecrement} sx={{ color: "#fff", p: 0.5 }}>
              <RemoveRoundedIcon fontSize="small" />
            </IconButton>
            <Typography sx={{ fontWeight: 800, minWidth: 20, textAlign: "center", color: "#fff" }}>
              {quantity}
            </Typography>
            <IconButton size="small" onClick={handleAdd} sx={{ color: "#fff", p: 0.5 }}>
              <AddRoundedIcon fontSize="small" />
            </IconButton>
          </Box>
        ) : (
          <Button
            variant="contained"
            size="small"
            onClick={handleAdd}
            startIcon={<AddRoundedIcon />}
            sx={{ borderRadius: 3, fontWeight: 700, px: 2 }}
          >
            Add
          </Button>
        )}
      </Box>
    </GlassCard>
  );
}
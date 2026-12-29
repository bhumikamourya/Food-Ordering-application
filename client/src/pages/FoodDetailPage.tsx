import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  Chip,
  Container,
  Divider,
  FormControlLabel,
  IconButton,
  Rating,
  Skeleton,
  TextField,
  Typography,
} from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import LocalFireDepartmentRoundedIcon from "@mui/icons-material/LocalFireDepartmentRounded";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";
import { useNavigate, useParams } from "react-router";

import { GlassCard, GradientButton } from "../components/ui";
import { foodApi } from "../services/api";
import { useCart } from "../store/CartContext";
import { useAuth } from "../store/AuthContext";
import { useToast } from "../store/ToastContext";
import type { AddOn, FoodItem } from "../types";

export default function FoodDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, setDrawerOpen } = useCart();
  const { user, isAuthenticated, toggleFavorite } = useAuth();
  const { showToast } = useToast();

  const [food, setFood] = useState<FoodItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [quantity, setQuantity] = useState(1);
  const [selectedAddOns, setSelectedAddOns] = useState<AddOn[]>([]);
  const [instructions, setInstructions] = useState("");

  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    foodApi
      .getById(id)
      .then((res) => {
        setFood(res.data);
        setError("");
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Dish not found");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const toggleAddOn = (addOn: AddOn) => {
    setSelectedAddOns((prev) =>
      prev.some((a) => a.name === addOn.name)
        ? prev.filter((a) => a.name !== addOn.name)
        : [...prev, addOn]
    );
  };

  const handleAddToCart = () => {
    if (!food || !food.inStock) return;
    addToCart(food, {
      quantity,
      addOns: selectedAddOns,
      specialInstructions: instructions,
    });
    showToast(`Added ${quantity} × ${food.title} to cart`, "success");
    setDrawerOpen(true);
  };

  const handleFavorite = async () => {
    if (!food) return;
    if (!isAuthenticated) {
      showToast("Please sign in to save favourites", "info");
      navigate("/login");
      return;
    }
    try {
      const added = await toggleFavorite(food._id);
      showToast(added ? "Added to favourites" : "Removed from favourites", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Action failed", "error");
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!food) return;
    if (!isAuthenticated) {
      showToast("Please sign in to post a review", "info");
      navigate("/login");
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await foodApi.addReview(food._id, {
        rating: reviewRating,
        comment: reviewComment.trim(),
      });
      setFood(res.data);
      setReviewComment("");
      setReviewRating(5);
      showToast("Thanks for your review!", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Failed to submit review", "error");
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Skeleton variant="rounded" height={420} sx={{ borderRadius: 5, mb: 3 }} />
        <Skeleton variant="text" height={48} width="50%" />
        <Skeleton variant="text" height={24} width="80%" />
      </Container>
    );
  }

  if (error || !food) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
          {error || "Dish not found"}
        </Alert>
        <Button startIcon={<ArrowBackRoundedIcon />} onClick={() => navigate("/menu")}>
          Back to Menu
        </Button>
      </Container>
    );
  }

  const isFav = Boolean(user?.favorites?.includes(food._id));
  const addOnSum = selectedAddOns.reduce((s, a) => s + a.price, 0);
  const totalPrice = (food.Price + addOnSum) * quantity;

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Button
        startIcon={<ArrowBackRoundedIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 3, color: "text.secondary" }}
      >
        Back
      </Button>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
          gap: { xs: 3, md: 5 },
          mb: 6,
        }}
      >
        <Box sx={{ position: "relative" }}>
          <Box
            component="img"
            src={food.Image}
            alt={food.title}
            sx={{
              width: "100%",
              height: { xs: 300, md: 440 },
              objectFit: "cover",
              borderRadius: 5,
              border: "1px solid rgba(255,255,255,0.10)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
            }}
          />
          <IconButton
            onClick={handleFavorite}
            aria-label="Toggle favourite"
            sx={{
              position: "absolute",
              top: 16,
              right: 16,
              color: isFav ? "#FF477E" : "#fff",
              background: "rgba(11,11,20,0.72)",
              backdropFilter: "blur(10px)",
            }}
          >
            {isFav ? <FavoriteRoundedIcon /> : <FavoriteBorderRoundedIcon />}
          </IconButton>
        </Box>

        <GlassCard sx={{ p: { xs: 3, md: 4 } }}>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1.5 }}>
            <Chip
              size="small"
              label={food.isVeg ? "Vegetarian" : "Non-Veg"}
              sx={{
                fontWeight: 700,
                color: food.isVeg ? "#42D6A4" : "#FF477E",
                background: food.isVeg
                  ? "rgba(66,214,164,0.12)"
                  : "rgba(255,71,126,0.12)",
              }}
            />
            <Chip size="small" label={food.category} variant="outlined" />
            {food.tag && (
              <Chip
                size="small"
                label={food.tag}
                sx={{ background: "rgba(255,107,53,0.14)", color: "#FF8A5C", fontWeight: 700 }}
              />
            )}
          </Box>

          <Typography variant="h3" sx={{ fontWeight: 900, letterSpacing: "-1px", mb: 1 }}>
            {food.title}
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2.5, flexWrap: "wrap", mb: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <StarRoundedIcon sx={{ color: "#FFC857" }} />
              <Typography sx={{ fontWeight: 800 }}>{food.rating?.toFixed(1)}</Typography>
              <Typography variant="body2" color="text.secondary">
                ({food.reviewCount} ratings)
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <AccessTimeRoundedIcon fontSize="small" color="action" />
              <Typography variant="body2" color="text.secondary">
                {food.deliveryTime}
              </Typography>
            </Box>
            {food.calories && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <LocalFireDepartmentRoundedIcon fontSize="small" sx={{ color: "#FF6B35" }} />
                <Typography variant="body2" color="text.secondary">
                  {food.calories} kcal
                </Typography>
              </Box>
            )}
            {food.serves && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                <PeopleAltOutlinedIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  Serves {food.serves}
                </Typography>
              </Box>
            )}
          </Box>

          <Typography color="text.secondary" sx={{ mb: 3 }}>
            {food.Description}
          </Typography>

          {food.addOns && food.addOns.length > 0 && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, mb: 1 }}>
                Add Extras (optional)
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                {food.addOns.map((addOn) => {
                  const checked = selectedAddOns.some((a) => a.name === addOn.name);
                  return (
                    <Box
                      key={addOn.name}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        px: 1.5,
                        borderRadius: 2,
                        background: checked ? "rgba(255,107,53,0.08)" : "rgba(255,255,255,0.03)",
                      }}
                    >
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={checked}
                            onChange={() => toggleAddOn(addOn)}
                            color="primary"
                          />
                        }
                        label={addOn.name}
                      />
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        +₹{addOn.price}
                      </Typography>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          )}

          <TextField
            label="Cooking instructions (optional)"
            placeholder="e.g., Less spicy, no onions, extra tissues"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            sx={{ mb: 3 }}
          />

          <Divider sx={{ mb: 2.5 }} />

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                border: "1px solid rgba(255,255,255,0.16)",
                borderRadius: 3,
                px: 1,
              }}
            >
              <IconButton onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                <RemoveRoundedIcon />
              </IconButton>
              <Typography sx={{ px: 2, fontWeight: 800 }}>{quantity}</Typography>
              <IconButton onClick={() => setQuantity((q) => q + 1)}>
                <AddRoundedIcon />
              </IconButton>
            </Box>

            <GradientButton
              fullWidth
              size="large"
              disabled={!food.inStock}
              onClick={handleAddToCart}
              sx={{ flex: 1, minWidth: 200 }}
            >
              {food.inStock ? `Add to Cart • ₹${totalPrice}` : "Currently Out of Stock"}
            </GradientButton>
          </Box>
        </GlassCard>
      </Box>

      {/* Reviews */}
      <GlassCard sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="h5" sx={{ fontWeight: 900, mb: 3 }}>
          Customer Reviews ({food.reviews?.length ?? 0})
        </Typography>

        <Box component="form" onSubmit={handleSubmitReview} sx={{ mb: 4 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
            Rate this dish
          </Typography>
          <Rating
            value={reviewRating}
            onChange={(_, val) => setReviewRating(val ?? 5)}
            size="large"
            sx={{ mb: 2 }}
          />
          <TextField
            multiline
            rows={2}
            placeholder={
              isAuthenticated
                ? "Share what you loved about this dish..."
                : "Sign in to post your review"
            }
            value={reviewComment}
            onChange={(e) => setReviewComment(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button type="submit" variant="contained" disabled={submittingReview}>
            {submittingReview ? "Posting..." : "Post Review"}
          </Button>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {!food.reviews || food.reviews.length === 0 ? (
          <Typography color="text.secondary">
            No reviews yet. Be the first to review {food.title}!
          </Typography>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            {food.reviews.map((rev) => (
              <Box
                key={rev._id}
                sx={{
                  p: 2,
                  borderRadius: 3,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.75 }}>
                  <Typography sx={{ fontWeight: 800 }}>{rev.userName}</Typography>
                  <Rating value={rev.rating} readOnly size="small" />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {rev.comment || "Rated this dish."}
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </GlassCard>
    </Container>
  );
}
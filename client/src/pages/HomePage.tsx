import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  InputAdornment,
  Skeleton,
  TextField,
  Typography,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import LocalDiningRoundedIcon from "@mui/icons-material/LocalDiningRounded";
import DeliveryDiningRoundedIcon from "@mui/icons-material/DeliveryDiningRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { useNavigate } from "react-router";

import { GlassCard, GradientButton } from "../components/ui";
import FoodCard from "../components/common/FoodCard";
import { foodApi } from "../services/api";
import type { FoodItem } from "../types";

const categories = [
  "All",
  "Indian",
  "Pizza",
  "Burgers",
  "Chinese",
  "Breakfast",
  "Desserts",
  "Drinks",
];

const steps = [
  {
    icon: <LocalDiningRoundedIcon sx={{ color: "#FF6B35", fontSize: 30 }} />,
    title: "Pick Your Cravings",
    desc: "Browse freshly prepared dishes across Indian, Italian, Chinese, and desserts.",
  },
  {
    icon: <VerifiedRoundedIcon sx={{ color: "#FFC857", fontSize: 30 }} />,
    title: "Customize & Save",
    desc: "Add extras, leave kitchen notes, and apply coupons like FOODIE20 at checkout.",
  },
  {
    icon: <DeliveryDiningRoundedIcon sx={{ color: "#42D6A4", fontSize: 30 }} />,
    title: "Track It Hot",
    desc: "Follow live order status from kitchen flame straight to your doorstep.",
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    foodApi
      .list()
      .then((res) => {
        if (active) {
          setFoods(res.data);
          setError("");
        }
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Could not load menu");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredFoods = useMemo(() => {
    return foods
      .filter((food) => {
        const matchesCategory =
          activeCategory === "All" ||
          food.category.toLowerCase() === activeCategory.toLowerCase();
        const q = search.trim().toLowerCase();
        const matchesSearch =
          !q ||
          food.title.toLowerCase().includes(q) ||
          food.Description.toLowerCase().includes(q) ||
          food.category.toLowerCase().includes(q);
        return matchesCategory && matchesSearch;
      })
      .slice(0, 8);
  }, [foods, activeCategory, search]);

  return (
    <Box
      sx={{
        py: { xs: 3, md: 5 },
        overflow: "hidden",
        background:
          "radial-gradient(ellipse at 10% 10%, rgba(255,107,53,0.12), transparent 38%), radial-gradient(ellipse at 92% 40%, rgba(255,71,126,0.08), transparent 35%)",
      }}
    >
      <Container maxWidth="xl">
        {/* HERO */}
        <GlassCard
          sx={{
            p: { xs: 3, md: 6 },
            mb: { xs: 5, md: 7 },
            overflow: "hidden",
            position: "relative",
            background:
              "linear-gradient(120deg, rgba(255,107,53,0.16), rgba(21,21,38,0.92) 55%, rgba(255,71,126,0.10))",
            borderRadius: { xs: 4, md: 7 },
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.05fr 0.95fr" },
              alignItems: "center",
              gap: { xs: 4, md: 4 },
            }}
          >
            <Box>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "2.6rem", sm: "3.4rem", md: "4.4rem" },
                  lineHeight: 1.07,
                  fontWeight: 900,
                  letterSpacing: "-0.04em",
                  mb: 2,
                }}
              >
                Cravings?
                <br />
                <Box component="span" sx={{ color: "#FF6B35" }}>
                  We've got you.
                </Box>
              </Typography>

              <Typography
                color="text.secondary"
                sx={{ mb: 3.5, maxWidth: 460, fontSize: { xs: "1rem", md: "1.08rem" } }}
              >
                Handcrafted curries, wood-fired pizzas, smash burgers, and street
                favourites — cooked fresh and delivered warm to your door.
              </Typography>

              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <GradientButton
                  size="large"
                  endIcon={<ArrowForwardRoundedIcon />}
                  onClick={() => navigate("/menu")}
                >
                  Explore full menu
                </GradientButton>
                <Button
                  size="large"
                  variant="outlined"
                  onClick={() =>
                    document
                      .getElementById("popular-food")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  See popular picks
                </Button>
              </Box>

              <Box sx={{ display: "flex", gap: 4, mt: 4.5, flexWrap: "wrap" }}>
                <Box>
                  <Typography sx={{ fontWeight: 900, fontSize: "1.25rem" }}>
                    4.9 / 5
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Average rating
                  </Typography>
                </Box>
                <Box>
                  <Typography sx={{ fontWeight: 900, fontSize: "1.25rem" }}>
                    25–30 min
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Express delivery
                  </Typography>
                </Box>
                <Box>
                  <Typography sx={{ fontWeight: 900, fontSize: "1.25rem", color: "#FFC857" }}>
                    FOODIE20
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    20% off ₹299+
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box sx={{ position: "relative", minHeight: { xs: 260, md: 390 } }}>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=90"
                alt="Freshly baked artisan pizza with toppings"
                sx={{
                  width: "100%",
                  height: { xs: 260, md: 390 },
                  objectFit: "cover",
                  borderRadius: 5,
                  boxShadow: "0 25px 70px rgba(0,0,0,0.45)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              />

              <GlassCard
                sx={{
                  position: "absolute",
                  bottom: 16,
                  left: 16,
                  p: 1.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.25,
                  background: "rgba(21,21,38,0.88)",
                  borderRadius: 3,
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                    background: "rgba(66,214,164,0.16)",
                    color: "#42D6A4",
                  }}
                >
                  <AccessTimeRoundedIcon fontSize="small" />
                </Box>
                <Box>
                  <Typography sx={{ fontWeight: 800, fontSize: 13 }}>
                    Free delivery
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    On orders ₹399+
                  </Typography>
                </Box>
              </GlassCard>

              <GlassCard
                sx={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  px: 1.5,
                  py: 1,
                  background: "rgba(21,21,38,0.88)",
                  borderRadius: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 0.6,
                }}
              >
                <StarRoundedIcon sx={{ color: "#FFC857", fontSize: 18 }} />
                <Typography sx={{ fontWeight: 800, fontSize: 14 }}>4.9</Typography>
                <Typography variant="caption" color="text.secondary">
                  Loved by foodies
                </Typography>
              </GlassCard>
            </Box>
          </Box>
        </GlassCard>

        {/* SEARCH + CATEGORIES */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 2, letterSpacing: "-0.5px" }}>
            Find your favourite dish
          </Typography>
          <TextField
            placeholder="Search butter chicken, pizza, burgers, chai..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ maxWidth: 620 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon color="action" />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>

        <Box sx={{ display: "flex", gap: 1.25, flexWrap: "wrap", mb: 5 }}>
          {categories.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              clickable
              onClick={() => setActiveCategory(cat)}
              color={activeCategory === cat ? "primary" : "default"}
              variant={activeCategory === cat ? "filled" : "outlined"}
              sx={{
                px: 1.25,
                py: 2.25,
                fontWeight: 700,
                borderRadius: 3,
                borderColor: "rgba(255,255,255,0.14)",
              }}
            />
          ))}
        </Box>

        {/* POPULAR DISHES */}
        <Box id="popular-food">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 2,
              mb: 3,
            }}
          >
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 900, letterSpacing: "-1px" }}>
                Popular dishes<span style={{ color: "#FF6B35" }}>.</span>
              </Typography>
              <Typography color="text.secondary">
                Fresh from our live MongoDB menu — click any dish to customize & read reviews.
              </Typography>
            </Box>
            <Button
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() => navigate("/menu")}
              sx={{ color: "#FF6B35", fontWeight: 700 }}
            >
              View all {foods.length || ""} dishes
            </Button>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
              {error} — Make sure the backend server is running on port 8080.
            </Alert>
          )}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                lg: "repeat(4, 1fr)",
              },
              gap: 3,
            }}
          >
            {loading
              ? Array.from({ length: 4 }).map((_, idx) => (
                  <Skeleton
                    key={idx}
                    variant="rounded"
                    height={360}
                    sx={{ borderRadius: 4, bgcolor: "rgba(255,255,255,0.06)" }}
                  />
                ))
              : filteredFoods.map((food) => <FoodCard key={food._id} food={food} />)}
          </Box>

          {!loading && !error && filteredFoods.length === 0 && (
            <Typography color="text.secondary" sx={{ textAlign: "center", py: 6 }}>
              No dishes matched your filter. Try another category or keyword.
            </Typography>
          )}
        </Box>

        {/* HOW IT WORKS */}
        <Box sx={{ mt: 9 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 900, letterSpacing: "-1px", mb: 3, textAlign: "center" }}
          >
            How Foodie works<span style={{ color: "#FF6B35" }}>.</span>
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 3,
            }}
          >
            {steps.map((step) => (
              <GlassCard key={step.title} sx={{ p: 3.5, textAlign: "center" }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    mx: "auto",
                    mb: 2,
                    borderRadius: 3,
                    display: "grid",
                    placeItems: "center",
                    background: "rgba(255,255,255,0.06)",
                  }}
                >
                  {step.icon}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                  {step.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {step.desc}
                </Typography>
              </GlassCard>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
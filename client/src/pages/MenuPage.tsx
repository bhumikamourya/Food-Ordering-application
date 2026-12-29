import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Chip,
  Container,
  FormControl,
  InputAdornment,
  MenuItem,
  Select,
  Skeleton,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

import FoodCard from "../components/common/FoodCard";
import { foodApi } from "../services/api";
import type { CategoryCount, FoodItem } from "../types";

export default function MenuPage() {
  const [foods, setFoods] = useState<FoodItem[]>([]);
  const [categories, setCategories] = useState<CategoryCount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [vegFilter, setVegFilter] = useState<"" | "true" | "false">("");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    foodApi
      .categories()
      .then((res) => setCategories(res.data))
      .catch(() => {
        // Non-blocking
      });
  }, []);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      setLoading(true);
      foodApi
        .list({
          category: activeCategory,
          search: search.trim(),
          veg: vegFilter,
          sort,
        })
        .then((res) => {
          if (active) {
            setFoods(res.data);
            setError("");
          }
        })
        .catch((err) => {
          if (active) {
            setError(err instanceof Error ? err.message : "Failed to load menu");
          }
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 180);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [activeCategory, search, vegFilter, sort]);

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 4, md: 6 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 900, letterSpacing: "-1.5px", mb: 1 }}>
          Explore the Menu<span style={{ color: "#FF6B35" }}>.</span>
        </Typography>
        <Typography color="text.secondary">
          Filter by cuisine, veg/non-veg preference, or sort by rating and price.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1.4fr auto auto" },
          gap: 2,
          alignItems: "center",
          mb: 3,
        }}
      >
        <TextField
          placeholder="Search dishes, ingredients, or cuisines..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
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

        <ToggleButtonGroup
          exclusive
          size="small"
          value={vegFilter}
          onChange={(_, val: "" | "true" | "false" | null) =>
            setVegFilter(val ?? "")
          }
          sx={{
            "& .MuiToggleButton-root": {
              px: 2,
              py: 1.4,
              fontWeight: 700,
              borderColor: "rgba(255,255,255,0.14)",
              textTransform: "none",
            },
          }}
        >
          <ToggleButton value="">All</ToggleButton>
          <ToggleButton value="true" sx={{ color: "#42D6A4" }}>
            Veg
          </ToggleButton>
          <ToggleButton value="false" sx={{ color: "#FF477E" }}>
            Non-Veg
          </ToggleButton>
        </ToggleButtonGroup>

        <FormControl sx={{ minWidth: 190 }} size="medium">
          <Select value={sort} onChange={(e) => setSort(e.target.value)}>
            <MenuItem value="featured">Sort: Featured</MenuItem>
            <MenuItem value="rating_desc">Sort: Top Rated</MenuItem>
            <MenuItem value="price_asc">Sort: Price Low → High</MenuItem>
            <MenuItem value="price_desc">Sort: Price High → Low</MenuItem>
            <MenuItem value="newest">Sort: Newest</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Box sx={{ display: "flex", gap: 1.25, flexWrap: "wrap", mb: 4 }}>
        <Chip
          label="All"
          clickable
          onClick={() => setActiveCategory("All")}
          color={activeCategory === "All" ? "primary" : "default"}
          variant={activeCategory === "All" ? "filled" : "outlined"}
          sx={{ px: 1.25, py: 2.25, fontWeight: 700, borderRadius: 3 }}
        />
        {categories.map((cat) => (
          <Chip
            key={cat.name}
            label={`${cat.name} (${cat.count})`}
            clickable
            onClick={() => setActiveCategory(cat.name)}
            color={activeCategory === cat.name ? "primary" : "default"}
            variant={activeCategory === cat.name ? "filled" : "outlined"}
            sx={{ px: 1.25, py: 2.25, fontWeight: 700, borderRadius: 3 }}
          />
        ))}
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
          {error}
        </Alert>
      )}

      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {loading ? "Loading dishes..." : `Showing ${foods.length} dish${foods.length === 1 ? "" : "es"}`}
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
            lg: "repeat(4, 1fr)",
          },
          gap: 3,
        }}
      >
        {loading
          ? Array.from({ length: 8 }).map((_, idx) => (
              <Skeleton
                key={idx}
                variant="rounded"
                height={360}
                sx={{ borderRadius: 4, bgcolor: "rgba(255,255,255,0.06)" }}
              />
            ))
          : foods.map((food) => <FoodCard key={food._id} food={food} />)}
      </Box>

      {!loading && !error && foods.length === 0 && (
        <Box sx={{ textAlign: "center", py: 10 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
            No dishes found
          </Typography>
          <Typography color="text.secondary">
            Try clearing your search or choosing a different dietary filter.
          </Typography>
        </Box>
      )}
    </Container>
  );
}
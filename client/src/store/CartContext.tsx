import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AddOn, CartItem, FoodItem, OrderItemSnapshot } from "../types";

const CART_KEY = "foodie_cart_items";

function buildCartKey(foodId: string, addOns: AddOn[], instructions: string) {
  const addOnIds = [...addOns]
    .map((a) => a.name)
    .sort()
    .join("|");
  return `${foodId}::${addOnIds}::${instructions.trim().toLowerCase()}`;
}

interface CartContextValue {
  items: CartItem[];
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  addToCart: (
    food: FoodItem,
    options?: {
      quantity?: number;
      addOns?: AddOn[];
      specialInstructions?: string;
    }
  ) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;
  getFoodQuantity: (foodId: string) => number;
  decrementFood: (foodId: string) => void;
  reorderItems: (orderItems: OrderItemSnapshot[]) => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addToCart = useCallback(
    (
      food: FoodItem,
      options?: {
        quantity?: number;
        addOns?: AddOn[];
        specialInstructions?: string;
      }
    ) => {
      const quantity = options?.quantity ?? 1;
      const addOns = options?.addOns ?? [];
      const specialInstructions = options?.specialInstructions ?? "";
      const cartKey = buildCartKey(food._id, addOns, specialInstructions);

      setItems((prev) => {
        const existing = prev.find((i) => i.cartKey === cartKey);
        if (existing) {
          return prev.map((i) =>
            i.cartKey === cartKey
              ? { ...i, quantity: i.quantity + quantity }
              : i
          );
        }
        return [
          ...prev,
          {
            cartKey,
            foodId: food._id,
            title: food.title,
            image: food.Image,
            price: food.Price,
            isVeg: food.isVeg,
            quantity,
            addOns,
            specialInstructions,
          },
        ];
      });
    },
    []
  );

  const updateQuantity = useCallback((cartKey: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((cartKey: string) => {
    setItems((prev) => prev.filter((i) => i.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const getFoodQuantity = useCallback(
    (foodId: string) =>
      items
        .filter((i) => i.foodId === foodId)
        .reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const decrementFood = useCallback((foodId: string) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.foodId === foodId);
      if (idx === -1) return prev;
      const next = [...prev];
      if (next[idx].quantity <= 1) {
        next.splice(idx, 1);
      } else {
        next[idx] = { ...next[idx], quantity: next[idx].quantity - 1 };
      }
      return next;
    });
  }, []);

  const reorderItems = useCallback((orderItems: OrderItemSnapshot[]) => {
    setItems((prev) => {
      const next = [...prev];
      for (const oi of orderItems) {
        const cartKey = buildCartKey(
          oi.foodId,
          oi.addOns || [],
          oi.specialInstructions || ""
        );
        const existing = next.find((i) => i.cartKey === cartKey);
        if (existing) {
          existing.quantity += oi.quantity;
        } else {
          next.push({
            cartKey,
            foodId: oi.foodId,
            title: oi.title,
            image: oi.image,
            price: oi.price,
            isVeg: true,
            quantity: oi.quantity,
            addOns: oi.addOns || [],
            specialInstructions: oi.specialInstructions || "",
          });
        }
      }
      return next;
    });
    setDrawerOpen(true);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce((sum, i) => {
        const addOnSum = i.addOns.reduce((s, a) => s + a.price, 0);
        return sum + (i.price + addOnSum) * i.quantity;
      }, 0),
    [items]
  );

  const deliveryFee = subtotal === 0 || subtotal >= 399 ? 0 : 40;

  return (
    <CartContext.Provider
      value={{
        items,
        drawerOpen,
        setDrawerOpen,
        totalItems,
        subtotal,
        deliveryFee,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        getFoodQuantity,
        decrementFood,
        reorderItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
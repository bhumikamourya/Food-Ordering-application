import type {
  Address,
  AddOn,
  AdminStats,
  ApiResponse,
  AppliedCoupon,
  CategoryCount,
  Coupon,
  FoodItem,
  Order,
  OrderStatus,
  PaymentMethod,
  User,
} from "../types";

export const TOKEN_KEY = "foodie_auth_token";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = localStorage.getItem(TOKEN_KEY);
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`/api${endpoint}`, {
    ...options,
    headers,
  });

  const payload = (await res.json().catch(() => ({}))) as ApiResponse<T>;

  if (!res.ok || payload.success === false) {
    throw new ApiError(
      payload.message || `Request failed (${res.status})`,
      res.status
    );
  }

  return payload;
}

export const authApi = {
  register: (body: {
    name: string;
    email: string;
    phone?: string;
    password: string;
  }) =>
    request<{ token: string; user: User }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  login: (body: { email: string; password: string }) =>
    request<{ token: string; user: User }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  me: () => request<User>("/auth/me"),
  updateProfile: (body: { name?: string; phone?: string }) =>
    request<User>("/auth/profile", {
      method: "PATCH",
      body: JSON.stringify(body),
    }),
  addAddress: (body: Omit<Address, "_id">) =>
    request<User>("/auth/addresses", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  deleteAddress: (addressId: string) =>
    request<User>(`/auth/addresses/${addressId}`, {
      method: "DELETE",
    }),
  toggleFavorite: (foodId: string) =>
    request<User>(`/auth/favorites/${foodId}`, {
      method: "POST",
    }),
};

export const foodApi = {
  list: (params?: {
    category?: string;
    search?: string;
    veg?: "true" | "false" | "";
    sort?: string;
    featured?: boolean;
  }) => {
    const query = new URLSearchParams();
    if (params?.category && params.category !== "All") {
      query.set("category", params.category);
    }
    if (params?.search) query.set("search", params.search);
    if (params?.veg) query.set("veg", params.veg);
    if (params?.sort) query.set("sort", params.sort);
    if (params?.featured) query.set("featured", "true");
    const qs = query.toString();
    return request<FoodItem[]>(`/foods${qs ? `?${qs}` : ""}`);
  },
  categories: () => request<CategoryCount[]>("/foods/categories"),
  getById: (id: string) => request<FoodItem>(`/foods/${id}`),
  addReview: (id: string, body: { rating: number; comment: string }) =>
    request<FoodItem>(`/foods/${id}/reviews`, {
      method: "POST",
      body: JSON.stringify(body),
    }),
  create: (body: Partial<FoodItem>) =>
    request<FoodItem>("/foods", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  update: (id: string, body: Partial<FoodItem>) =>
    request<FoodItem>(`/foods/${id}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),
  remove: (id: string) =>
    request<null>(`/foods/${id}`, {
      method: "DELETE",
    }),
};

export const couponApi = {
  list: () => request<Coupon[]>("/coupons"),
  validate: (code: string, subtotal: number) =>
    request<AppliedCoupon>("/coupons/validate", {
      method: "POST",
      body: JSON.stringify({ code, subtotal }),
    }),
};

export const orderApi = {
  create: (body: {
    items: Array<{
      foodId: string;
      quantity: number;
      addOns: AddOn[];
      specialInstructions?: string;
    }>;
    deliveryAddress: Omit<Address, "_id" | "isDefault">;
    paymentMethod: PaymentMethod;
    deliveryInstructions?: string;
    couponCode?: string;
  }) =>
    request<Order>("/orders", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  myOrders: () => request<Order[]>("/orders/my"),
  getById: (id: string) => request<Order>(`/orders/${id}`),
  cancel: (id: string) =>
    request<Order>(`/orders/${id}/cancel`, {
      method: "PATCH",
    }),
  allOrders: () => request<Order[]>("/orders"),
  updateStatus: (id: string, status: OrderStatus, note?: string) =>
    request<Order>(`/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status, note }),
    }),
};

export const adminApi = {
  stats: () => request<AdminStats>("/admin/stats"),
};
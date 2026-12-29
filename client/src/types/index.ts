export type UserRole = "user" | "admin";

export interface Address {
  _id: string;
  label: string;
  line1: string;
  line2?: string;
  city: string;
  state?: string;
  pincode: string;
  phone: string;
  isDefault?: boolean;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  addresses: Address[];
  favorites: string[];
}

export interface AddOn {
  name: string;
  price: number;
}

export interface Review {
  _id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface FoodItem {
  _id: string;
  title: string;
  Image: string;
  Price: number;
  category: string;
  Description: string;
  isVeg: boolean;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  tag: string;
  featured: boolean;
  inStock: boolean;
  calories?: number;
  serves?: string;
  addOns: AddOn[];
  reviews: Review[];
}

export interface CategoryCount {
  name: string;
  count: number;
}

export interface CartItem {
  cartKey: string;
  foodId: string;
  title: string;
  image: string;
  price: number;
  isVeg: boolean;
  quantity: number;
  addOns: AddOn[];
  specialInstructions: string;
}

export interface Coupon {
  _id?: string;
  code: string;
  description: string;
  discountType: "percent" | "flat" | "freeDelivery";
  value: number;
  minOrder: number;
  maxDiscount: number;
}

export interface AppliedCoupon {
  code: string;
  description: string;
  discountType: "percent" | "flat" | "freeDelivery";
  discount: number;
  freeDelivery: boolean;
}

export type OrderStatus =
  | "Order Placed"
  | "Preparing"
  | "Out for Delivery"
  | "Delivered"
  | "Cancelled";

export type PaymentMethod = "UPI" | "Card" | "Cash on Delivery";

export interface OrderItemSnapshot {
  foodId: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  addOns: AddOn[];
  specialInstructions: string;
  lineTotal: number;
}

export interface OrderStatusEvent {
  status: string;
  note: string;
  at: string;
}

export interface Order {
  _id: string;
  orderNumber: string;
  userId: string;
  userName: string;
  userEmail: string;
  items: OrderItemSnapshot[];
  deliveryAddress: Omit<Address, "_id" | "isDefault">;
  paymentMethod: PaymentMethod;
  paymentStatus: "Paid" | "Pending" | "Refunded";
  deliveryInstructions: string;
  couponCode: string;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  status: OrderStatus;
  estimatedMinutes: number;
  timeline: OrderStatusEvent[];
  createdAt: string;
}

export interface AdminStats {
  totalRevenue: number;
  totalOrders: number;
  activeOrders: number;
  totalDishes: number;
  inStockDishes: number;
  totalCustomers: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  count?: number;
  data: T;
}
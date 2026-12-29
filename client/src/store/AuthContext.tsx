import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { authApi, TOKEN_KEY } from "../services/api";
import type { Address, User } from "../types";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (payload: {
    name: string;
    email: string;
    phone?: string;
    password: string;
  }) => Promise<User>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  updateProfile: (payload: { name?: string; phone?: string }) => Promise<User>;
  addAddress: (payload: Omit<Address, "_id">) => Promise<User>;
  deleteAddress: (addressId: string) => Promise<User>;
  toggleFavorite: (foodId: string) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const res = await authApi.me();
      setUser(res.data);
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const login = useCallback(async (email: string, password: string) => {
    const res = await authApi.login({ email, password });
    localStorage.setItem(TOKEN_KEY, res.data.token);
    setUser(res.data.user);
    return res.data.user;
  }, []);

  const register = useCallback(
    async (payload: {
      name: string;
      email: string;
      phone?: string;
      password: string;
    }) => {
      const res = await authApi.register(payload);
      localStorage.setItem(TOKEN_KEY, res.data.token);
      setUser(res.data.user);
      return res.data.user;
    },
    []
  );

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    async (payload: { name?: string; phone?: string }) => {
      const res = await authApi.updateProfile(payload);
      setUser(res.data);
      return res.data;
    },
    []
  );

  const addAddress = useCallback(async (payload: Omit<Address, "_id">) => {
    const res = await authApi.addAddress(payload);
    setUser(res.data);
    return res.data;
  }, []);

  const deleteAddress = useCallback(async (addressId: string) => {
    const res = await authApi.deleteAddress(addressId);
    setUser(res.data);
    return res.data;
  }, []);

  const toggleFavorite = useCallback(async (foodId: string) => {
    const res = await authApi.toggleFavorite(foodId);
    setUser(res.data);
    return res.data.favorites.includes(foodId);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === "admin",
        login,
        register,
        logout,
        refreshUser,
        updateProfile,
        addAddress,
        deleteAddress,
        toggleFavorite,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
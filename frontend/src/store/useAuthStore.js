import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api } from "../api/client";

export const demoCredentials = [
  { role: "customer", label: "Customer", email: "aarav.joshi.customer@foodfleet.test", password: "Password@123" },
  { role: "restaurant_owner", label: "Restaurant Owner", email: "owner1@foodfleet.test", password: "Password@123" },
  { role: "delivery_partner", label: "Delivery Partner", email: "sameer.shinde.rider@foodfleet.test", password: "Password@123" },
  { role: "admin", label: "Admin", email: "admin@foodfleet.test", password: "Password@123" }
];

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      loading: false,
      async login(credentials) {
        set({ loading: true });
        const { data } = await api.post("/auth/login", credentials);
        set({ user: data.user, token: data.token, loading: false });
        return data.user;
      },
      async register(payload) {
        set({ loading: true });
        const { data } = await api.post("/auth/register", payload);
        set({ user: data.user, token: data.token, loading: false });
        return data.user;
      },
      logout() {
        set({ user: null, token: null });
      },
      stopLoading() {
        set({ loading: false });
      }
    }),
    { name: "foodfleet-auth" }
  )
);

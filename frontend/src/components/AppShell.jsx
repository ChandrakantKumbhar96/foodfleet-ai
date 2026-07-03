import {
  BarChart3,
  Bike,
  Bot,
  ClipboardList,
  Gauge,
  History,
  Home,
  LogOut,
  MenuSquare,
  Search,
  Settings,
  ShoppingCart,
  Store,
  Users
} from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import clsx from "clsx";
import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";

const nav = {
  customer: [
    ["Dashboard", "/customer", Home],
    ["Restaurants", "/restaurants", Store],
    ["Food Search", "/foods", Search],
    ["Cart", "/cart", ShoppingCart],
    ["Tracking", "/orders/tracking", Bike],
    ["History", "/orders/history", History]
  ],
  restaurant_owner: [
    ["Dashboard", "/restaurant-owner", Gauge],
    ["Menu", "/restaurant-owner/menu", MenuSquare],
    ["Live Orders", "/restaurant-owner/live-orders", ClipboardList],
    ["Forecast", "/restaurant-owner/forecast", BarChart3],
    ["Sentiment", "/restaurant-owner/sentiment", Bot]
  ],
  delivery_partner: [["Deliveries", "/delivery", Bike]],
  admin: [
    ["Admin", "/admin", Gauge],
    ["Users", "/admin/users", Users],
    ["Analytics", "/admin/analytics", BarChart3],
    ["Restaurants", "/restaurants", Store]
  ]
};

export function AppShell() {
  const { user, logout } = useAuthStore();
  const cartCount = useCartStore((state) => state.items.length);
  const navigate = useNavigate();
  const items = nav[user?.role] || [];

  return (
    <div className="app-grid">
      <aside className="border-r border-fleet-line bg-white px-4 py-5">
        <div className="mb-7 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-fleet-saffron text-lg font-black text-white">F</span>
          <div>
            <p className="text-lg font-black text-fleet-ink">FoodFleet AI</p>
            <p className="text-xs font-semibold text-fleet-muted">Multi-vendor ops</p>
          </div>
        </div>
        <nav className="space-y-1">
          {items.map(([label, to, Icon]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                clsx(
                  "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-bold transition",
                  isActive ? "bg-fleet-cream text-fleet-saffron" : "text-fleet-muted hover:bg-stone-50 hover:text-fleet-ink"
                )
              }
            >
              <span className="flex items-center gap-3">
                <Icon size={18} /> {label}
              </span>
              {label === "Cart" && cartCount ? (
                <span className="rounded-full bg-fleet-green px-2 text-xs text-white">{cartCount}</span>
              ) : null}
            </NavLink>
          ))}
        </nav>
        <button
          className="mt-8 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-fleet-muted hover:bg-stone-50"
          onClick={() => {
            logout();
            navigate("/");
          }}
        >
          <LogOut size={18} /> Logout
        </button>
      </aside>
      <main className="min-w-0">
        <header className="sticky top-0 z-10 border-b border-fleet-line bg-white/90 px-5 py-3 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-fleet-muted">{user?.role?.replace("_", " ")}</p>
              <h1 className="text-xl font-black text-fleet-ink">Welcome, {user?.name || "FoodFleet user"}</h1>
            </div>
            <div className="flex min-w-[260px] items-center gap-2 rounded-lg border border-fleet-line bg-white px-3 py-2">
              <Search size={18} className="text-fleet-muted" />
              <input className="w-full outline-none" placeholder="Search orders, food, dashboards" />
            </div>
          </div>
        </header>
        <div className="p-5">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

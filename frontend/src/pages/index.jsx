import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import toast from "react-hot-toast";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import {
  Bike,
  Bot,
  CheckCircle2,
  Clock3,
  CreditCard,
  IndianRupee,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  ShoppingCart,
  Star,
  Store,
  TrendingUp,
  Users
} from "lucide-react";
import { api, extractError, SOCKET_URL } from "../api/client";
import { ChartPanel } from "../components/ChartPanel";
import { FoodCard } from "../components/FoodCard";
import { StatCard } from "../components/StatCard";
import { useAuthStore, demoCredentials } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";
import {
  demandData,
  foodImage,
  revenueData,
  sampleMenu,
  sampleOrders,
  sampleRestaurants,
  sentimentData
} from "../data/sampleData";

const roleHome = {
  customer: "/customer",
  restaurant_owner: "/restaurant-owner",
  delivery_partner: "/delivery",
  admin: "/admin"
};

function useGet(endpoint, fallback, pick = (data) => data) {
  const [state, setState] = useState({ data: fallback, loading: true, error: "" });

  useEffect(() => {
    let mounted = true;
    api
      .get(endpoint)
      .then(({ data }) => mounted && setState({ data: pick(data), loading: false, error: "" }))
      .catch((error) => mounted && setState({ data: fallback, loading: false, error: extractError(error) }));
    return () => {
      mounted = false;
    };
  }, [endpoint]);

  return state;
}

function StatusPill({ status }) {
  const done = ["delivered", "paid", "approved"].includes(status);
  return (
    <span className={done ? "rounded-md bg-emerald-50 px-2 py-1 text-xs font-black text-fleet-green" : "rounded-md bg-orange-50 px-2 py-1 text-xs font-black text-fleet-saffron"}>
      {status?.replaceAll("_", " ")}
    </span>
  );
}

export function LandingPage() {
  return (
    <main className="min-h-screen bg-white">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-lg bg-fleet-saffron text-lg font-black text-white">F</span>
          <span className="text-xl font-black text-fleet-ink">FoodFleet AI</span>
        </Link>
        <div className="flex gap-2">
          <Link to="/login" className="btn-secondary">Login</Link>
          <Link to="/register" className="btn-primary">Register</Link>
        </div>
      </header>
      <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 pb-10 pt-6 lg:grid-cols-[1fr_1.08fr]">
        <div>
          <h1 className="max-w-3xl text-4xl font-black leading-tight text-fleet-ink md:text-6xl">
            FoodFleet AI
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-fleet-muted">
            Intelligent multi-vendor food delivery and restaurant management with live ordering, delivery tracking,
            role dashboards, demand forecasting, sentiment intelligence, and AI recommendations.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/login" className="btn-primary"><ShieldCheck size={18} /> Try demo login</Link>
            <Link to="/login" className="btn-secondary"><Search size={18} /> Explore menu</Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <StatCard icon={Store} label="Restaurants" value="10+" tone="orange" detail="Pune and Mumbai" />
            <StatCard icon={Bot} label="AI APIs" value="5" tone="green" detail="ML-backed fallbacks" />
            <StatCard icon={Bike} label="Real time" value="Socket.IO" tone="ink" detail="Orders and riders" />
          </div>
        </div>
        <div className="panel overflow-hidden rounded-lg">
          <img src={foodImage} alt="Indian food delivery dishes" className="h-[430px] w-full object-cover" />
        </div>
      </section>
    </main>
  );
}

export function LoginPage() {
  const [form, setForm] = useState(demoCredentials[0]);
  const { login, loading, stopLoading } = useAuthStore();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    try {
      const user = await login({ email: form.email, password: form.password });
      toast.success(`Logged in as ${user.role.replace("_", " ")}`);
      navigate(roleHome[user.role]);
    } catch (error) {
      stopLoading();
      toast.error(extractError(error));
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-fleet-cream p-5">
      <form onSubmit={submit} className="panel w-full max-w-5xl rounded-lg p-6">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Link to="/" className="text-xl font-black text-fleet-ink">FoodFleet AI</Link>
            <h1 className="mt-8 text-3xl font-black text-fleet-ink">Login</h1>
            <p className="mt-2 text-fleet-muted">Use seeded credentials after running the backend seed command.</p>
            <label className="mt-6 block text-sm font-bold text-fleet-ink">Email</label>
            <input className="input mt-2" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <label className="mt-4 block text-sm font-bold text-fleet-ink">Password</label>
            <input className="input mt-2" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button className="btn-primary mt-6 w-full" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>
            <Link className="mt-4 block text-center text-sm font-bold text-fleet-saffron" to="/register">Create an account</Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {demoCredentials.map((credential) => (
              <button
                type="button"
                key={credential.role}
                onClick={() => setForm(credential)}
                className="rounded-lg border border-fleet-line bg-white p-4 text-left transition hover:border-fleet-saffron"
              >
                <p className="font-black text-fleet-ink">{credential.label}</p>
                <p className="mt-2 break-all text-sm text-fleet-muted">{credential.email}</p>
              </button>
            ))}
          </div>
        </div>
      </form>
    </main>
  );
}

export function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "Password@123", role: "customer", phone: "", area: "Kothrud" });
  const { register, stopLoading } = useAuthStore();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    try {
      const user = await register({
        name: form.name,
        email: form.email,
        password: form.password,
        role: form.role,
        phone: form.phone,
        address: { line1: "New FoodFleet user", area: form.area, city: "Pune", pincode: "411038" }
      });
      toast.success("Registered successfully");
      navigate(roleHome[user.role]);
    } catch (error) {
      stopLoading();
      toast.error(extractError(error));
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-fleet-cream p-5">
      <form onSubmit={submit} className="panel w-full max-w-xl rounded-lg p-6">
        <Link to="/" className="text-xl font-black text-fleet-ink">FoodFleet AI</Link>
        <h1 className="mt-7 text-3xl font-black text-fleet-ink">Register</h1>
        <div className="mt-5 grid gap-4">
          <input className="input" placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input className="input" placeholder="Mobile number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <select className="input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="customer">Customer</option>
            <option value="restaurant_owner">Restaurant Owner</option>
            <option value="delivery_partner">Delivery Partner</option>
          </select>
          <input className="input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>
        <button className="btn-primary mt-6 w-full">Create account</button>
      </form>
    </main>
  );
}

export function CustomerDashboard() {
  const user = useAuthStore((state) => state.user);
  const { data: orders } = useGet("/orders", sampleOrders, (data) => data.orders);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    if (!user?.id) return;
    api
      .post(`/ai/recommendations/${user.id}`, {})
      .then(({ data }) => setRecommendations(data.recommendations || []))
      .catch(() => setRecommendations(sampleMenu.slice(0, 4).map((item) => ({ item, reason: "Popular with similar customers." }))));
  }, [user?.id]);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={ShoppingCart} label="Active orders" value={orders.filter((order) => order.status !== "delivered").length} />
        <StatCard icon={Clock3} label="Fastest ETA" value="18 min" tone="green" />
        <StatCard icon={Star} label="Avg rating" value="4.6" tone="ink" />
        <StatCard icon={Bot} label="AI picks" value={recommendations.length || 4} tone="green" />
      </div>
      <section className="panel rounded-lg p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-black text-fleet-ink">AI Recommendations</h2>
          <Link to="/foods" className="text-sm font-black text-fleet-saffron">View all food</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {(recommendations.length ? recommendations : sampleMenu.slice(0, 4).map((item) => ({ item, reason: "Popular nearby." }))).map((rec) => (
            <div key={rec.item._id} className="rounded-lg border border-fleet-line bg-white p-3">
              <FoodCard item={rec.item} />
              <p className="mt-3 text-sm font-semibold text-fleet-muted">{rec.reason}</p>
            </div>
          ))}
        </div>
      </section>
      <LiveOrderStrip orders={orders} />
    </div>
  );
}

function LiveOrderStrip({ orders }) {
  return (
    <section className="panel rounded-lg p-4">
      <h2 className="mb-4 text-lg font-black text-fleet-ink">Live Orders</h2>
      <div className="grid gap-3 md:grid-cols-3">
        {orders.slice(0, 3).map((order) => (
          <Link key={order._id} to="/orders/tracking" className="rounded-lg border border-fleet-line bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="font-black text-fleet-ink">{order.restaurant?.name || "Restaurant"}</p>
              <StatusPill status={order.status} />
            </div>
            <p className="mt-2 text-sm text-fleet-muted">{order.items?.map((item) => `${item.quantity}x ${item.name}`).join(", ")}</p>
            <p className="mt-3 text-sm font-black text-fleet-saffron">ETA {order.etaMinutes || 18} min</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function RestaurantsPage() {
  const [query, setQuery] = useState("");
  const { data } = useGet(`/restaurants?search=${encodeURIComponent(query)}`, sampleRestaurants, (response) => response.items);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-black text-fleet-ink">Restaurant Listing</h1>
        <input className="input max-w-sm" placeholder="Search restaurants or cuisines" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.map((restaurant) => (
          <article key={restaurant._id} className="panel overflow-hidden rounded-lg">
            <img src={restaurant.image || foodImage} alt={restaurant.name} className="h-44 w-full object-cover" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-fleet-ink">{restaurant.name}</h2>
                  <p className="text-sm text-fleet-muted">{restaurant.area}, {restaurant.city}</p>
                </div>
                <span className="rounded-md bg-emerald-50 px-2 py-1 text-xs font-black text-fleet-green">{restaurant.rating} ★</span>
              </div>
              <p className="mt-3 text-sm font-semibold text-fleet-muted">{restaurant.cuisines?.join(", ")}</p>
              <Link to={`/foods?restaurantId=${restaurant._id}`} className="btn-primary mt-4 w-full">View menu</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function FoodsPage() {
  const [filters, setFilters] = useState({ search: "", diet: "", spiceLevel: "", maxPrice: "" });
  const endpoint = `/menu?search=${filters.search}&diet=${filters.diet}&spiceLevel=${filters.spiceLevel}&maxPrice=${filters.maxPrice}`;
  const { data } = useGet(endpoint, sampleMenu, (response) => response.items);
  const add = useCartStore((state) => state.add);

  return (
    <div className="space-y-5">
      <div className="panel rounded-lg p-4">
        <div className="grid gap-3 md:grid-cols-4">
          <input className="input" placeholder="Search food" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
          <select className="input" value={filters.diet} onChange={(e) => setFilters({ ...filters, diet: e.target.value })}>
            <option value="">Veg or non-veg</option>
            <option value="veg">Veg</option>
            <option value="non-veg">Non-veg</option>
          </select>
          <select className="input" value={filters.spiceLevel} onChange={(e) => setFilters({ ...filters, spiceLevel: e.target.value })}>
            <option value="">Spice level</option>
            <option value="mild">Mild</option>
            <option value="medium">Medium</option>
            <option value="spicy">Spicy</option>
          </select>
          <input className="input" placeholder="Max price" value={filters.maxPrice} onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })} />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {data.map((item) => (
          <FoodCard
            key={item._id}
            item={item}
            onAdd={(food) => {
              add(food);
              toast.success(`${food.name} added`);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function CartPage() {
  const { items, update, total } = useCartStore();

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <section className="panel rounded-lg p-4">
        <h1 className="text-2xl font-black text-fleet-ink">Cart</h1>
        <div className="mt-4 space-y-3">
          {items.length ? items.map((item) => (
            <div key={item._id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-fleet-line bg-white p-3">
              <div className="flex items-center gap-3">
                <img src={item.image || foodImage} alt={item.name} className="h-16 w-20 rounded-lg object-cover" />
                <div>
                  <p className="font-black text-fleet-ink">{item.name}</p>
                  <p className="text-sm text-fleet-muted">Rs {item.price}</p>
                </div>
              </div>
              <input className="input w-24" type="number" min="0" value={item.quantity} onChange={(e) => update(item._id, Number(e.target.value))} />
            </div>
          )) : <p className="text-fleet-muted">Cart is empty.</p>}
        </div>
      </section>
      <aside className="panel h-fit rounded-lg p-4">
        <p className="text-sm font-bold text-fleet-muted">Total</p>
        <p className="mt-1 text-3xl font-black text-fleet-ink">Rs {total()}</p>
        <Link to="/checkout" className="btn-primary mt-5 w-full"><CreditCard size={18} /> Checkout</Link>
      </aside>
    </div>
  );
}

export function CheckoutPage() {
  const { items, clear, total } = useCartStore();
  const [address, setAddress] = useState({ line1: "12 Sai Residency", area: "Kothrud", city: "Pune", pincode: "411038" });
  const [paymentMethod, setPaymentMethod] = useState("stripe");
  const navigate = useNavigate();

  async function placeOrder() {
    if (!items.length) return toast.error("Add items before checkout");
    const restaurantId = items[0].restaurant?._id || items[0].restaurant || "demo";
    try {
      const { data } = await api.post("/orders", {
        restaurantId,
        paymentMethod,
        address,
        items: items.map((item) => ({ menuItemId: item._id, quantity: item.quantity }))
      });
      if (paymentMethod === "stripe") {
        const session = await api.post("/payments/create-checkout-session", { orderId: data.order._id });
        if (session.data.url) window.location.href = session.data.url;
      }
      clear();
      toast.success("Order placed");
      navigate("/orders/tracking");
    } catch (error) {
      toast.error(extractError(error));
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
      <section className="panel rounded-lg p-4">
        <h1 className="text-2xl font-black text-fleet-ink">Checkout</h1>
        <div className="mt-5 grid gap-3">
          {Object.keys(address).map((key) => (
            <input key={key} className="input" value={address[key]} onChange={(e) => setAddress({ ...address, [key]: e.target.value })} />
          ))}
          <select className="input" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            <option value="stripe">Stripe test payment</option>
            <option value="cash">Cash on delivery</option>
          </select>
        </div>
      </section>
      <aside className="panel h-fit rounded-lg p-4">
        <p className="text-sm font-bold text-fleet-muted">Payable amount</p>
        <p className="mt-1 text-3xl font-black text-fleet-ink">Rs {total()}</p>
        <button className="btn-primary mt-5 w-full" onClick={placeOrder}><PackageCheck size={18} /> Place order</button>
      </aside>
    </div>
  );
}

export function OrderTrackingPage() {
  const user = useAuthStore((state) => state.user);
  const { data: orders } = useGet("/orders", sampleOrders, (data) => data.orders);
  const [active, setActive] = useState(sampleOrders[1]);
  const [location, setLocation] = useState({ lat: 18.52, lng: 73.85 });

  useEffect(() => {
    if (orders[0]) setActive(orders[0]);
  }, [orders]);

  useEffect(() => {
    if (!active?._id) return undefined;
    const socket = io(SOCKET_URL);
    socket.emit("join", { userId: user?.id, role: user?.role, orderId: active._id });
    socket.on("order:status", setActive);
    socket.on("delivery:location", (payload) => setLocation({ lat: payload.lat, lng: payload.lng }));
    return () => socket.disconnect();
  }, [active?._id, user?.id, user?.role]);

  const steps = ["placed", "confirmed", "preparing", "ready", "picked_up", "out_for_delivery", "delivered"];
  const current = steps.indexOf(active?.status);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
      <section className="panel rounded-lg p-5">
        <h1 className="text-2xl font-black text-fleet-ink">Order Tracking</h1>
        <p className="mt-1 text-fleet-muted">{active?.restaurant?.name || "Restaurant"} · ETA {active?.etaMinutes || 18} min</p>
        <div className="mt-6 grid gap-3">
          {steps.map((step, index) => (
            <div key={step} className="flex items-center gap-3">
              <span className={index <= current ? "grid h-8 w-8 place-items-center rounded-full bg-fleet-green text-white" : "grid h-8 w-8 place-items-center rounded-full bg-stone-100 text-fleet-muted"}>
                <CheckCircle2 size={16} />
              </span>
              <p className="font-bold text-fleet-ink">{step.replaceAll("_", " ")}</p>
            </div>
          ))}
        </div>
      </section>
      <aside className="panel rounded-lg p-5">
        <h2 className="text-lg font-black text-fleet-ink">Live rider location</h2>
        <div className="mt-4 grid h-64 place-items-center rounded-lg border border-fleet-line bg-[linear-gradient(135deg,#e8f6ef_25%,#fffaf2_25%,#fffaf2_50%,#e8f6ef_50%,#e8f6ef_75%,#fffaf2_75%)] bg-[length:40px_40px]">
          <div className="rounded-lg bg-white px-4 py-3 text-center shadow-soft">
            <Bike className="mx-auto text-fleet-green" />
            <p className="mt-2 text-sm font-black text-fleet-ink">{location.lat.toFixed(3)}, {location.lng.toFixed(3)}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}

export function OrderHistoryPage() {
  const { data } = useGet("/orders", sampleOrders, (response) => response.orders);
  return (
    <section className="panel rounded-lg p-4">
      <h1 className="text-2xl font-black text-fleet-ink">Order History</h1>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-fleet-muted">
            <tr><th className="py-3">Restaurant</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th></tr>
          </thead>
          <tbody>
            {data.map((order) => (
              <tr key={order._id} className="border-t border-fleet-line">
                <td className="py-3 font-bold">{order.restaurant?.name}</td>
                <td>{order.items?.map((item) => `${item.quantity}x ${item.name}`).join(", ")}</td>
                <td>Rs {order.total}</td>
                <td><StatusPill status={order.status} /></td>
                <td>{new Date(order.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function RestaurantOwnerDashboard() {
  const { data } = useGet("/analytics/restaurant", {
    revenue: 184000,
    liveOrders: 12,
    menuCount: 90,
    averageRating: 4.5,
    topDishes: demandData.map((item) => ({ name: item.name, count: item.demand })),
    sentiment: { positive: 68, neutral: 20, negative: 12 }
  });

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={IndianRupee} label="Sales" value={`Rs ${Math.round(data.revenue || 0)}`} />
        <StatCard icon={Clock3} label="Live orders" value={data.liveOrders || 0} tone="green" />
        <StatCard icon={Store} label="Menu items" value={data.menuCount || 0} tone="ink" />
        <StatCard icon={Star} label="Rating" value={(data.averageRating || 4.5).toFixed(1)} tone="green" />
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <ChartPanel title="Demand Forecast">
          <ResponsiveContainer><BarChart data={data.topDishes?.length ? data.topDishes : demandData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="count" fill="#f47b20" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
        </ChartPanel>
        <ChartPanel title="Sentiment">
          <ResponsiveContainer><PieChart><Pie data={sentimentData} dataKey="value" nameKey="name" outerRadius={94}>{["#2c9f6b", "#f7b84b", "#e0564a"].map((color) => <Cell key={color} fill={color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer>
        </ChartPanel>
      </div>
    </div>
  );
}

export function MenuManagementPage() {
  const { data } = useGet("/menu", sampleMenu, (response) => response.items);
  const [items, setItems] = useState(data);
  const [form, setForm] = useState({ name: "", cuisine: "Maharashtrian", category: "Snacks", price: 120, isVeg: true, spiceLevel: "medium", restaurant: "" });

  useEffect(() => setItems(data), [data]);

  async function createItem(event) {
    event.preventDefault();
    try {
      const { data: response } = await api.post("/menu", { ...form, price: Number(form.price), preparationTime: 15, tags: [form.cuisine] });
      setItems([response.item, ...items]);
      toast.success("Menu item added");
    } catch {
      setItems([{ ...form, _id: crypto.randomUUID(), price: Number(form.price), rating: 4.2, image: foodImage }, ...items]);
      toast.success("Added locally for demo");
    }
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[380px_1fr]">
      <form onSubmit={createItem} className="panel h-fit rounded-lg p-4">
        <h1 className="text-xl font-black text-fleet-ink">Menu Management</h1>
        <div className="mt-4 grid gap-3">
          {["name", "cuisine", "category", "price", "restaurant"].map((field) => (
            <input key={field} className="input" placeholder={field} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} />
          ))}
          <select className="input" value={form.spiceLevel} onChange={(e) => setForm({ ...form, spiceLevel: e.target.value })}>
            <option value="mild">Mild</option><option value="medium">Medium</option><option value="spicy">Spicy</option>
          </select>
          <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={form.isVeg} onChange={(e) => setForm({ ...form, isVeg: e.target.checked })} /> Veg item</label>
          <button className="btn-primary"><Plus size={18} /> Add item</button>
        </div>
      </form>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => <FoodCard key={item._id} item={item} />)}
      </div>
    </div>
  );
}

export function LiveOrdersPage() {
  const { data } = useGet("/orders", sampleOrders, (response) => response.orders);
  const [orders, setOrders] = useState(data);
  const statuses = ["confirmed", "preparing", "ready", "picked_up", "out_for_delivery", "delivered"];

  useEffect(() => setOrders(data), [data]);

  async function update(order, status) {
    setOrders(orders.map((item) => (item._id === order._id ? { ...item, status } : item)));
    try {
      await api.patch(`/orders/${order._id}/status`, { status });
      toast.success("Order status updated");
    } catch (error) {
      toast.error(extractError(error));
    }
  }

  return (
    <section className="panel rounded-lg p-4">
      <h1 className="text-2xl font-black text-fleet-ink">Live Order Management</h1>
      <div className="mt-4 space-y-3">
        {orders.map((order) => (
          <div key={order._id} className="rounded-lg border border-fleet-line bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-black text-fleet-ink">{order.restaurant?.name || "Restaurant"}</p>
                <p className="text-sm text-fleet-muted">{order.items?.map((item) => `${item.quantity}x ${item.name}`).join(", ")}</p>
              </div>
              <StatusPill status={order.status} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {statuses.map((status) => <button key={status} className="btn-secondary py-2 text-xs" onClick={() => update(order, status)}>{status.replaceAll("_", " ")}</button>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ForecastDashboard() {
  const [forecast, setForecast] = useState(null);

  async function runForecast() {
    const payload = { restaurantId: "demo", dish: "Paneer Tikka", dayOfWeek: "Saturday", timeSlot: "dinner", festivalFlag: true, recentDemand: 42 };
    try {
      const { data } = await api.post("/ai/forecast/demand", payload);
      setForecast(data);
    } catch {
      setForecast({ ...payload, predictedDemand: 58, confidence: 0.72, model: "demo-fallback", drivers: ["festival", "dinner", "recent demand"] });
    }
  }

  useEffect(() => { runForecast(); }, []);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-black text-fleet-ink">Demand Forecast Dashboard</h1>
        <button className="btn-primary" onClick={runForecast}><TrendingUp size={18} /> Refresh</button>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={TrendingUp} label="Predicted demand" value={forecast?.predictedDemand || 0} />
        <StatCard icon={Bot} label="Model" value={forecast?.model || "AI"} tone="green" />
        <StatCard icon={PackageCheck} label="Confidence" value={`${Math.round((forecast?.confidence || 0.7) * 100)}%`} tone="ink" />
      </div>
      <ChartPanel title="Dish Forecast">
        <ResponsiveContainer><AreaChart data={demandData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Area dataKey="demand" fill="#2c9f6b" stroke="#2c9f6b" fillOpacity={0.22} /></AreaChart></ResponsiveContainer>
      </ChartPanel>
    </div>
  );
}

export function SentimentDashboard() {
  const [text, setText] = useState("Food was hot and delivery was quick");
  const [analysis, setAnalysis] = useState({ sentiment: "positive", aspect: "delivery", confidence: 0.86 });

  async function analyze() {
    try {
      const { data } = await api.post("/ai/nlp/analyze-review", { text });
      setAnalysis(data);
    } catch {
      setAnalysis({ sentiment: text.includes("late") ? "negative" : "positive", aspect: "food", confidence: 0.64 });
    }
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[380px_1fr]">
      <section className="panel h-fit rounded-lg p-4">
        <h1 className="text-xl font-black text-fleet-ink">Sentiment Dashboard</h1>
        <textarea className="input mt-4 min-h-32" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn-primary mt-3 w-full" onClick={analyze}><Bot size={18} /> Analyze review</button>
        <div className="mt-4 rounded-lg bg-fleet-cream p-4">
          <p className="font-black text-fleet-ink">{analysis.sentiment} · {analysis.aspect}</p>
          <p className="text-sm text-fleet-muted">Confidence {Math.round(analysis.confidence * 100)}%</p>
        </div>
      </section>
      <ChartPanel title="Review Sentiment Mix">
        <ResponsiveContainer><PieChart><Pie data={sentimentData} dataKey="value" nameKey="name" outerRadius={100} label>{["#2c9f6b", "#f7b84b", "#e0564a"].map((color) => <Cell key={color} fill={color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer>
      </ChartPanel>
    </div>
  );
}

export function DeliveryDashboard() {
  const user = useAuthStore((state) => state.user);
  const { data } = useGet("/orders", sampleOrders, (response) => response.orders);
  const [orders, setOrders] = useState(data);
  const completed = orders.filter((order) => order.status === "delivered").length;

  useEffect(() => setOrders(data), [data]);

  function simulate(order) {
    const socket = io(SOCKET_URL);
    socket.emit("join", { userId: user?.id, role: "delivery_partner", orderId: order._id });
    let tick = 0;
    const timer = setInterval(() => {
      tick += 1;
      socket.emit("delivery:location", { orderId: order._id, lat: 18.52 + tick * 0.004, lng: 73.85 + tick * 0.004 });
      if (tick === 6) {
        clearInterval(timer);
        socket.disconnect();
        toast.success("Location simulation complete");
      }
    }, 900);
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={Bike} label="Assigned" value={orders.length} />
        <StatCard icon={PackageCheck} label="Completed" value={completed} tone="green" />
        <StatCard icon={IndianRupee} label="Earnings" value={`Rs ${completed * 65 + 600}`} tone="ink" />
      </div>
      <section className="panel rounded-lg p-4">
        <h1 className="text-2xl font-black text-fleet-ink">Delivery Partner Dashboard</h1>
        <div className="mt-4 space-y-3">
          {orders.map((order) => (
            <div key={order._id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-fleet-line bg-white p-4">
              <div>
                <p className="font-black text-fleet-ink">{order.restaurant?.name || "Restaurant"}</p>
                <p className="text-sm text-fleet-muted">Rs {order.total} · ETA {order.etaMinutes || 18} min</p>
              </div>
              <div className="flex gap-2">
                <button className="btn-secondary py-2 text-sm" onClick={() => simulate(order)}>Simulate location</button>
                <StatusPill status={order.status} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function AdminDashboard() {
  const { data } = useGet("/analytics/admin", {
    revenue: 521000,
    orderCount: 200,
    userCount: 39,
    restaurantCount: 10,
    statusCounts: { delivered: 120, preparing: 18, placed: 26 },
    topRestaurants: sampleRestaurants.map((restaurant, index) => ({ name: restaurant.name, revenue: 90000 - index * 7000 })),
    revenueByDay: revenueData
  });

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard icon={IndianRupee} label="Revenue" value={`Rs ${Math.round(data.revenue || 0)}`} />
        <StatCard icon={ShoppingCart} label="Orders" value={data.orderCount || 0} tone="green" />
        <StatCard icon={Users} label="Users" value={data.userCount || 0} tone="ink" />
        <StatCard icon={Store} label="Restaurants" value={data.restaurantCount || 0} />
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <ChartPanel title="Revenue Analytics">
          <ResponsiveContainer><LineChart data={data.revenueByDay?.length ? data.revenueByDay : revenueData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="date" /><YAxis /><Tooltip /><Line dataKey="amount" stroke="#f47b20" strokeWidth={3} /></LineChart></ResponsiveContainer>
        </ChartPanel>
        <ChartPanel title="Top Restaurants">
          <ResponsiveContainer><BarChart data={data.topRestaurants}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" tick={{ fontSize: 11 }} /><YAxis /><Tooltip /><Bar dataKey="revenue" fill="#2c9f6b" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
        </ChartPanel>
      </div>
    </div>
  );
}

export function UserManagementPage() {
  const { data } = useGet("/users", demoCredentials.map((demo, index) => ({ _id: demo.role, name: demo.label, email: demo.email, role: demo.role, isBlocked: index === 2 })), (response) => response.users);
  const [users, setUsers] = useState(data);
  useEffect(() => setUsers(data), [data]);

  async function toggle(user) {
    setUsers(users.map((item) => (item._id === user._id ? { ...item, isBlocked: !item.isBlocked } : item)));
    try {
      await api.patch(`/users/${user._id}/block`, { isBlocked: !user.isBlocked });
    } catch (error) {
      toast.error(extractError(error));
    }
  }

  return (
    <section className="panel rounded-lg p-4">
      <h1 className="text-2xl font-black text-fleet-ink">User Management</h1>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-fleet-muted"><tr><th className="py-3">Name</th><th>Email</th><th>Role</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-t border-fleet-line">
                <td className="py-3 font-bold">{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td><StatusPill status={user.isBlocked ? "blocked" : "approved"} /></td>
                <td><button className="btn-secondary py-2 text-xs" onClick={() => toggle(user)}>{user.isBlocked ? "Unblock" : "Block"}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function AnalyticsPage() {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <ChartPanel title="Platform Performance">
        <ResponsiveContainer><AreaChart data={revenueData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="date" /><YAxis /><Tooltip /><Area dataKey="amount" stroke="#f47b20" fill="#f47b20" fillOpacity={0.18} /></AreaChart></ResponsiveContainer>
      </ChartPanel>
      <ChartPanel title="Top Dishes">
        <ResponsiveContainer><BarChart data={demandData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="demand" fill="#2c9f6b" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
      </ChartPanel>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-fleet-cream p-5 text-center">
      <div>
        <h1 className="text-4xl font-black text-fleet-ink">Page not found</h1>
        <Link className="btn-primary mt-5" to="/">Go home</Link>
      </div>
    </main>
  );
}

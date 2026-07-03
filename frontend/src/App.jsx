import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/AppShell";
import { ProtectedRoute } from "./components/ProtectedRoute";
import {
  AdminDashboard,
  AnalyticsPage,
  CartPage,
  CheckoutPage,
  CustomerDashboard,
  DeliveryDashboard,
  FoodsPage,
  ForecastDashboard,
  LandingPage,
  LoginPage,
  LiveOrdersPage,
  MenuManagementPage,
  NotFoundPage,
  OrderHistoryPage,
  OrderTrackingPage,
  RegisterPage,
  RestaurantOwnerDashboard,
  RestaurantsPage,
  SentimentDashboard,
  UserManagementPage
} from "./pages";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route path="/foods" element={<ProtectedRoute roles={["customer", "admin"]}><FoodsPage /></ProtectedRoute>} />
        <Route path="/restaurants" element={<ProtectedRoute roles={["customer", "admin"]}><RestaurantsPage /></ProtectedRoute>} />
        <Route path="/customer" element={<ProtectedRoute roles={["customer"]}><CustomerDashboard /></ProtectedRoute>} />
        <Route path="/cart" element={<ProtectedRoute roles={["customer"]}><CartPage /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute roles={["customer"]}><CheckoutPage /></ProtectedRoute>} />
        <Route path="/orders/tracking" element={<ProtectedRoute roles={["customer", "delivery_partner", "admin"]}><OrderTrackingPage /></ProtectedRoute>} />
        <Route path="/orders/history" element={<ProtectedRoute roles={["customer"]}><OrderHistoryPage /></ProtectedRoute>} />
        <Route path="/restaurant-owner" element={<ProtectedRoute roles={["restaurant_owner"]}><RestaurantOwnerDashboard /></ProtectedRoute>} />
        <Route path="/restaurant-owner/menu" element={<ProtectedRoute roles={["restaurant_owner"]}><MenuManagementPage /></ProtectedRoute>} />
        <Route path="/restaurant-owner/live-orders" element={<ProtectedRoute roles={["restaurant_owner"]}><LiveOrdersPage /></ProtectedRoute>} />
        <Route path="/restaurant-owner/forecast" element={<ProtectedRoute roles={["restaurant_owner"]}><ForecastDashboard /></ProtectedRoute>} />
        <Route path="/restaurant-owner/sentiment" element={<ProtectedRoute roles={["restaurant_owner"]}><SentimentDashboard /></ProtectedRoute>} />
        <Route path="/delivery" element={<ProtectedRoute roles={["delivery_partner"]}><DeliveryDashboard /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute roles={["admin"]}><UserManagementPage /></ProtectedRoute>} />
        <Route path="/admin/analytics" element={<ProtectedRoute roles={["admin"]}><AnalyticsPage /></ProtectedRoute>} />
      </Route>
      <Route path="/dashboard" element={<Navigate to="/customer" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

const Stripe = require("stripe");

function hasUsableStripeKey() {
  return Boolean(process.env.STRIPE_SECRET_KEY && !process.env.STRIPE_SECRET_KEY.includes("change_me"));
}

async function createCheckoutSession(order) {
  if (!hasUsableStripeKey()) {
    return {
      id: `mock_session_${order._id}`,
      url: `${process.env.STRIPE_SUCCESS_URL || "http://localhost:5173/orders/tracking"}&mockSession=true&orderId=${order._id}`,
      mode: "mock"
    };
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2026-02-25.clover"
  });

  return stripe.checkout.sessions.create({
    mode: "payment",
    success_url: `${process.env.STRIPE_SUCCESS_URL}?session_id={CHECKOUT_SESSION_ID}&orderId=${order._id}`,
    cancel_url: process.env.STRIPE_CANCEL_URL,
    line_items: order.items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: "inr",
        unit_amount: Math.round(item.price * 100),
        product_data: {
          name: item.name
        }
      }
    })),
    metadata: {
      orderId: String(order._id),
      platform: "FoodFleet AI"
    }
  });
}

module.exports = { createCheckoutSession };

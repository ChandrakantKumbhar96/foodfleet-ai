const swaggerJsdoc = require("swagger-jsdoc");

const definition = {
  openapi: "3.0.3",
  info: {
    title: "FoodFleet AI API",
    version: "1.0.0",
    description: "REST API for FoodFleet AI multi-vendor food delivery platform."
  },
  servers: [{ url: "/api" }],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    }
  },
  paths: {
    "/auth/register": { post: { summary: "Register a user" } },
    "/auth/login": { post: { summary: "Login and receive a JWT" } },
    "/restaurants": { get: { summary: "List restaurants" }, post: { summary: "Create restaurant profile" } },
    "/menu": { get: { summary: "Search menu items" }, post: { summary: "Create menu item" } },
    "/orders": { get: { summary: "List orders by role" }, post: { summary: "Place order" } },
    "/payments/create-checkout-session": { post: { summary: "Create Stripe Checkout Session" } },
    "/ai/recommendations/{customerId}": { post: { summary: "AI food recommendations" } },
    "/ai/forecast/demand": { post: { summary: "Demand forecast" } },
    "/ai/nlp/analyze-review": { post: { summary: "Review sentiment and aspect analysis" } },
    "/ai/eta/predict": { post: { summary: "Delivery ETA prediction" } },
    "/ai/inventory/alerts/{restaurantId}": { get: { summary: "Smart inventory alerts" } }
  }
};

const swaggerSpec = swaggerJsdoc({
  definition,
  apis: ["./src/routes/*.js", "./src/models/*.js"]
});

module.exports = swaggerSpec;
